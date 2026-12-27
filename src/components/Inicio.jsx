import { useState } from 'react'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import ItensFlutuantes from './ItensFlutuantes'
import Marquee from './Marquee'

const links = [
  { nome: 'GitHub', url: 'https://github.com/marianaclarice', Icone: FaGithub },
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/mariana-clarice-385168327/', Icone: FaLinkedin },
  { nome: 'E-mail', url: 'mailto:mclaricesilva04@gmail.com', Icone: Mail },
]

export default function Inicio({ t }) {
  const [semImagem, setSemImagem] = useState(false)

  return (
    <section id="inicio" className="flex min-h-svh flex-col overflow-hidden pt-14">
      <div className="flex flex-1 flex-col items-center justify-center py-6">
        <div className="relative flex aspect-[655/380] w-[min(70vw,1340px,120svh)] items-center justify-center">
          <div className="quadriculado absolute left-[11%] top-[12%] h-[76%] w-[78%]" />

          {semImagem ? (
            <div className="relative flex aspect-[655/170] w-full items-center justify-center border-2 border-dashed border-slate-300 text-slate-400">
              public/portfolio.png
            </div>
          ) : (
            <>
              <img
                src={`${import.meta.env.BASE_URL}portfolio.png`}
                alt="Portfolio"
                onError={() => setSemImagem(true)}
                className="pointer-events-none relative block h-auto w-full scale-125 dark:hidden"
              />
              <img
                src={`${import.meta.env.BASE_URL}portfolio-branco.png`}
                alt="Portfolio"
                className="pointer-events-none relative hidden h-auto w-full scale-125 dark:block"
              />
            </>
          )}

          <ItensFlutuantes t={t} />
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-12">
          {links.map(({ nome, url, Icone }) => (
            <li key={nome}>
              <a
                href={url}
                target={url.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex flex-col items-center gap-1 text-sm font-medium uppercase text-black no-underline transition hover:-translate-y-1 dark:text-white"
              >
                <Icone size={20} />
                {nome}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Marquee />
    </section>
  )
}