import { useState } from 'react'
import Navbar from './components/Navbar'
import Inicio from './components/Inicio'
import SobreMim from './components/SobreMim'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import { textos } from './textos'

export default function App() {
  const [idioma, setIdioma] = useState('pt')
  const [escuro, setEscuro] = useState(false)
  const t = textos[idioma]

  function trocarIdioma() {
    const novo = idioma === 'pt' ? 'en' : 'pt'
    setIdioma(novo)
    document.documentElement.lang = novo === 'pt' ? 'pt-BR' : 'en'
  }

  function trocarTema() {
    setEscuro(!escuro)
    document.documentElement.classList.toggle('dark', !escuro)
  }

  return (
    <div className="relative bg-white text-slate-900 dark:bg-[#171616] dark:text-[#eeeef0]">
      <Navbar t={t} idioma={idioma} trocarIdioma={trocarIdioma} escuro={escuro} trocarTema={trocarTema} />
      <main>
        <Inicio t={t} />
        <SobreMim idioma={idioma} />
        <Projetos idioma={idioma} />
        <Contato idioma={idioma} />
      </main>
    </div>
  )
}
