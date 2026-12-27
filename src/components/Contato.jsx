import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Asterisk, Check, Copy, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Digitacao from './Digitacao'
import Revelar from './Revelar'
import { textosContato } from '../textosContato'

const nome = 'Mariana Clarice'
const email = 'mclaricesilva04@gmail.com'

const redes = [
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/mariana-clarice-385168327/', Icone: FaLinkedin },
  { nome: 'GitHub', url: 'https://github.com/marianaclarice', Icone: FaGithub },
]

const botao =
  'group flex cursor-pointer items-center gap-2 rounded-xl border border-black px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-1 hover:border-[#F48FCD] hover:bg-[#F48FCD] hover:text-black active:scale-95 dark:border-white'

function Selo({ texto }) {
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-72">
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="size-full animate-[spin_25s_linear_infinite] fill-current motion-reduce:animate-none"
      >
        <path id="circulo" d="M 100 20 a 80 80 0 1 1 -0.1 0" fill="none" />
        <text className="text-[11px] font-semibold uppercase">
          <textPath href="#circulo" textLength="500">
            {texto}
          </textPath>
        </text>
      </svg>
      <Asterisk
        aria-hidden="true"
        strokeWidth={2.5}
        className="absolute inset-0 m-auto size-1/2 text-[#F48FCD] transition duration-700 group-hover:rotate-180 group-hover:scale-110"
      />
    </div>
  )
}

export default function Contato({ idioma = 'pt' }) {
  const t = textosContato[idioma]
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section
      id="contato"
      className="relative flex min-h-[85svh] flex-col overflow-hidden bg-white text-black dark:bg-[#171616] dark:text-[#eeeef0]"
    >
      <div className="quadriculado pointer-events-none absolute inset-x-[5%] top-[10%] h-[70%]" />

      <div className="relative grid flex-1 items-center gap-12 px-6 py-24 md:grid-cols-[1fr_auto] md:px-[14vw]">
        <Revelar>
          <Digitacao
            key={idioma}
            texto={t.titulo}
            className="w-fit pr-[1ch] text-[clamp(2rem,4.5vw,4.5rem)] font-semibold"
          />
          <p className="mt-5 max-w-xl text-[clamp(1rem,1.3vw,1.25rem)] leading-relaxed">{t.texto}</p>

          <p className="mt-4 flex items-center gap-2 text-sm font-semibold uppercase">
            <MapPin size={18} className="text-[#F48FCD]" />
            Recife, PE
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${email}`} className={`${botao} bg-black text-white dark:bg-white dark:text-black`}>
              <Mail size={18} />
              {email}
            </a>
            <button type="button" onClick={copiar} className={botao}>
              {copiado ? <Check size={18} /> : <Copy size={18} />}
              <span aria-live="polite">{copiado ? t.copiado : t.copiar}</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            {redes.map(({ nome, url, Icone }) => (
              <a key={nome} href={url} target="_blank" rel="noreferrer" className={botao}>
                <Icone size={18} />
                {nome}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </Revelar>

        <Revelar atraso={150} className="w-full md:w-[18vw] md:min-w-52">
          <Selo texto={t.selo} />
        </Revelar>
      </div>

      <div className="h-[2px] bg-linear-to-r from-white via-slate-600 to-white dark:from-slate-950 dark:via-white dark:to-slate-950" />
      <footer className="relative flex flex-col items-center justify-between gap-3 px-6 py-6 text-sm sm:flex-row md:px-[14vw]">
        <p>
          © {new Date().getFullYear()} {nome}
        </p>
        <p>{t.feito}</p>
        <a href="#inicio" className="group flex items-center gap-1 font-semibold">
          {t.topo}
          <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-1" />
        </a>
      </footer>
    </section>
  )
}
