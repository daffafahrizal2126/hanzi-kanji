
import { useState } from 'react'

export default function SearchBar({
  value,
  onSubmit,
  placeholder
}: {
  value?: string
  onSubmit: (t: string) => void
  placeholder?: string
}) {
  const [text, setText] = useState(value ?? '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const t = (text || '').trim()
    if (!t) return
    onSubmit(t)
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={placeholder ?? 'Masukkan karakter (bisa banyak)'}
      />
      <button className="btn" type="submit">Tampilkan</button>
    </form>
  )
}
