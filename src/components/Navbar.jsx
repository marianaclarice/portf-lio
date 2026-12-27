import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const botao =
  'rounded-lg border border-black/10 px-3 py-1.5 cursor-pointer transition hover:bg-black/5 active:scale-95 dark:border-white/20 dark:hover:bg-white/10'

const link =
  'relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'

export default function Navbar({ t, idioma, trocarIdioma, escuro, trocarTema }) {
  const [passouDoInicio, setPassouDoInicio] = useState(false)
  const [noSobre, setNoSobre] = useState(false)

  useEffect(() => {
    function verificar() {
      const inicio = document.getElementById('inicio')
      if (inicio) setPassouDoInicio(window.scrollY > inicio.offsetHeight - 56)

      const sobre = document.getElementById('sobre')?.getBoundingClientRect()
      setNoSobre(Boolean(sobre && sobre.top <= 28 && sobre.bottom > 28))
    }

    verificar()
    window.addEventListener('scroll', verificar, { passive: true })
    window.addEventListener('resize', verificar)
    return () => {
      window.removeEventListener('scroll', verificar)
      window.removeEventListener('resize', verificar)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 bg-transparent transition duration-300 ${
      passouDoInicio ? 'backdrop-blur-md' : ''
    } ${noSobre ? 'text-black' : ''}`}
    >
      <nav className="flex h-14 items-center justify-end gap-3 px-4 text-xs font-semibold uppercase sm:gap-10 sm:px-[6vw] sm:text-sm">
        <a href="#sobre" className={link}>{t.sobre}</a>
        <a href="#projetos" className={link}>{t.projetos}</a>
        <a href="#contato" className={link}>{t.contato}</a>

        <div className="flex items-center gap-2">
          <button type="button" onClick={trocarIdioma} className={botao} aria-label="Trocar idioma">
            <span className={idioma === 'en' ? 'underline underline-offset-4' : ''}>EN</span>/
            <span className={idioma === 'pt' ? 'underline underline-offset-4' : ''}>PT</span>
          </button>
          <button type="button" onClick={trocarTema} className={botao} aria-label="Trocar tema">
            {escuro ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
      <div
        className={`h-[1.5px] bg-linear-to-r from-white via-[#0c0c0c] to-[#ebdfe8] transition-opacity duration-300 dark:from-slate-950 dark:via-white dark:to-slate-950 ${
          passouDoInicio ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </header>
  )
}
