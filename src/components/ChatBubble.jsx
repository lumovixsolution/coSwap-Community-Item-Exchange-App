import { cn } from '../utils/helpers'

export default function ChatBubble({ message, isOwn, avatar }) {
  return (
    <div className={cn('flex gap-2', isOwn ? 'flex-row-reverse' : 'flex-row')}>
      {!isOwn && (
        <img src={avatar} alt="" className="mt-auto h-8 w-8 rounded-full object-cover" />
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-2.5 text-sm',
          isOwn
            ? 'rounded-br-md bg-gradient-to-br from-eco-purple to-eco-emerald text-white'
            : 'glass rounded-bl-md text-eco-text'
        )}
      >
        <p>{message.text}</p>
        <p className={cn('mt-1 text-[10px]', isOwn ? 'text-white/70' : 'text-eco-muted')}>
          {message.time}
        </p>
      </div>
    </div>
  )
}
