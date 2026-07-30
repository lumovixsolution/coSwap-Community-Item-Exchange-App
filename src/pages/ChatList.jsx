import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { chats, getUserById, getItemById } from '../data'
import { cn } from '../utils/helpers'

export default function ChatList() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Messages</h1>
        <p className="mt-1 text-sm text-eco-muted">{chats.length} conversations</p>
      </div>

      <div className="space-y-2">
        {chats.map((chat) => {
          const user = getUserById(chat.userId)
          const item = getItemById(chat.itemId)
          return (
            <Link
              key={chat.id}
              to={`/chat/${chat.id}`}
              className={cn(
                'glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-eco-purple/40',
                chat.unread > 0 && 'border-eco-purple/25 bg-eco-purple/5'
              )}
            >
              <div className="relative shrink-0">
                <img src={user.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                {chat.unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-eco-emerald px-1 text-[10px] font-bold text-white">
                    {chat.unread}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-medium text-white">{user.name}</p>
                  <span className="shrink-0 text-xs text-eco-muted">{chat.time}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-eco-emerald">{item?.name}</p>
                <p className="mt-1 truncate text-sm text-eco-muted">{chat.lastMessage}</p>
              </div>
              {item && (
                <img
                  src={item.images[0]}
                  alt=""
                  className="hidden h-12 w-12 rounded-xl object-cover sm:block"
                />
              )}
            </Link>
          )
        })}
      </div>

      {chats.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center text-eco-muted">
          <MessageCircle className="mx-auto h-8 w-8" />
          <p className="mt-3">No conversations yet</p>
        </div>
      )}
    </div>
  )
}
