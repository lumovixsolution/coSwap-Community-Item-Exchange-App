const FALLBACK =
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'

export default function SafeImage({
  src,
  alt = '',
  className = '',
  fallback = FALLBACK,
  ...props
}) {
  return (
    <img
      src={src || fallback}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== fallback) {
          e.currentTarget.src = fallback
        }
      }}
      {...props}
    />
  )
}
