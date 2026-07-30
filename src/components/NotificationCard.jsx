import {
  ArrowLeftRight,
  MessageCircle,
  Heart,
  Trophy,
  Star,
  Bell,
  Info,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../utils/helpers'
import { useApp } from '../context/AppContext'

const icons = {
  swap: ArrowLeftRight,
  message: MessageCircle,
  like: Heart,
  achievement: Trophy,
  review: Star,
  system: Info,
}

export default function NotificationCard({ notification }) {
  const { markNotificationRead } = useApp()
  const Icon = icons[notification.type] || Bell

  return (
    <Link
      to={notification.link || '/notifications'}
      onClick={() => markNotificationRead(notification.id)}
      className={cn(
        'glass flex gap-4 rounded-2xl p-4 transition hover:border-eco-purple/40',
        !notification.read && 'border-eco-purple/30 bg-eco-purple/5'
      )}
    >
      <div className="relative shrink-0">
        {notification.avatar ? (
          <img src={notification.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-eco-purple/40 to-eco-emerald/40">
            <Icon className="h-5 w-5 text-white" />
          </div>
        )}
        {!notification.read && (
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-eco-emerald ring-2 ring-eco-bg" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-medium text-white">{notification.title}</h4>
          <span className="shrink-0 text-xs text-eco-muted">{notification.time}</span>
        </div>
        <p className="mt-1 text-sm text-eco-muted line-clamp-2">{notification.message}</p>
      </div>
    </Link>
  )
}
