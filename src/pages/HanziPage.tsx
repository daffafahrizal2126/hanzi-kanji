
import { useState } from 'react'
import SearchBar from '../shared/SearchBar'
import HanziGrid from '../widgets/HanziGrid'

export default function HanziPage({ theme }: { theme: 'light' | 'dark' }) {
  const [text, setText] = useState<string>('我爱学习中文')
  return (
    <section className="hanzi">
      <h2>Hanzi (CN)</h2>
      <p>Masukkan beberapa karakter Hanzi. Semua karakter unik akan ditampilkan dan dianimasikan.</p>
      <SearchBar value={text} onSubmit={setText} placeholder="contoh: 我爱学习中文..." />
      <HanziGrid text={text} theme={theme} />
    </section>
  )
}
