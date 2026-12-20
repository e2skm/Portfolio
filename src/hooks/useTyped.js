import { useEffect, useState } from 'react'

// Typing effect. Falls back to a static first word when the visitor prefers reduced motion.
export default function useTyped(words, { type = 90, erase = 45, hold = 1600 } = {}) {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [text, setText] = useState(reduced ? words.join(' · ') : '')

  useEffect(() => {
    if (reduced) return
    let w = 0, c = 0, deleting = false, t
    const tick = () => {
      const word = words[w]
      c += deleting ? -1 : 1
      setText(word.slice(0, c))
      let delay = deleting ? erase : type
      if (!deleting && c === word.length) { deleting = true; delay = hold }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300 }
      t = setTimeout(tick, delay)
    }
    t = setTimeout(tick, 400)
    return () => clearTimeout(t)
  }, [words, reduced, type, erase, hold])

  return text
}
