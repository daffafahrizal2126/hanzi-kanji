
import { Link, Route, Routes, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import HanziPage from './pages/HanziPage'
import KanjiPage from './pages/KanjiPage'

type Theme = 'light' | 'dark'

export default function App() {
  const location = useLocation()
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as Theme | null)
    if (saved === 'light' || saved === 'dark') setTheme(saved)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="container">
      <header className="header">
        <h1>Stroke Order Viewer</h1>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <nav className="nav">
            <Link className={location.pathname.startsWith('/hanzi') ? 'active' : ''} to="/hanzi">Hanzi (CN)</Link>
            <Link className={location.pathname.startsWith('/kanji') ? 'active' : ''} to="/kanji">Kanji (JP)</Link>
          </nav>
          <div className="theme">
            <button className={theme==='light'?'active':''} onClick={()=>setTheme('light')}>Light</button>
            <button className={theme==='dark'?'active':''} onClick={()=>setTheme('dark')}>Dark</button>
          </div>
        </div>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/hanzi" replace />} />
          <Route path="/hanzi" element={<HanziPage theme={theme} />} />
          <Route path="/kanji" element={<KanjiPage theme={theme} />} />
        </Routes>
      </main>
      <footer className="footer">
        <small>Data: hanzi-writer-data & animCJK (via node_modules). Renderer: HanziWriter (CN) & inline SVG (JP).</small>
      </footer>
    </div>
  )
}
