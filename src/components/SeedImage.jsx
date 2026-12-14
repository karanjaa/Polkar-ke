import { useState } from 'react'

// Deterministic placeholder imagery: picsum returns one fixed photo per seed, so
// a seed string *is* the picture. Never rename or rebrand a seed — changing the
// string silently swaps the photo.
function photoUrl(seed, size = 900) {
  return `https://picsum.photos/seed/${seed}/${size}/${size}`
}

export default function SeedImage({ seed, alt, size = 900, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`media-img media-img--fallback ${className}`} aria-label={alt} role="img">
        <span>{alt}</span>
      </div>
    )
  }

  return (
    <img
      className={`media-img ${className}`}
      src={photoUrl(seed, size)}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
