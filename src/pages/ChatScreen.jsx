import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import ChatBubble from '../components/ChatBubble'
import { getChatById, getUserById, getItemById } from '../data'
import { useApp } from '../context/AppContext'

export default function ChatScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const chat = getChatById(id) || getChatById('c1')
  const user = getUserById(chat.userId)
  const item = getItemById(chat.itemId)
  const { user: me } = useApp()
  const [messages, setMessages] = useState(chat.messages)
  const [text, setText] = useState('')

  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        senderId: me.id,
        text: text.trim(),
        time: 'Just now',
      },
    ])
    setText('')
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-10rem)] max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-eco-surface/60">
      <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
        <button type="button" onClick={() => navigate('/chat')} className="rounded-lg p-2 hover:bg-white/5">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <img src={user.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-white">{user.name}</p>
          <p className="truncate text-xs text-eco-muted">About: {item?.name}</p>
        </div>
        {item && (
          <Link to={`/items/${item.id}`}>
            <img src={item.images[0]} alt="" className="h-10 w-10 rounded-xl object-cover" />
          </Link>
        )}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg}
            isOwn={msg.senderId === me.id}
            avatar={user.avatar}
          />
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2 border-t border-white/5 p-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
        />
        <button
          type="submit"
          className="gradient-btn rounded-xl px-4 text-white"
          aria-label="Send"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  )
}
