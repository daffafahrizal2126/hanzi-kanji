
import { useState } from 'react'
import SearchBar from '../shared/SearchBar'
import KanjiGrid from '../widgets/KanjiGrid'

export default function KanjiPage({ theme }: { theme: 'light' | 'dark' }) {
  const [text, setText] = useState<string>('日本語学習')
  return (
    <section className="kanji">
      <h2>Kanji (JP)</h2>
      <p>Masukkan beberapa karakter Kanji. Semua karakter unik akan dimuat dari AnimCJK (SVG animasi).</p>
      <SearchBar value={text} onSubmit={setText} placeholder="contoh: 日本語学習..." />
      <KanjiGrid text={text} theme={theme} />
    </section>
  )
}
