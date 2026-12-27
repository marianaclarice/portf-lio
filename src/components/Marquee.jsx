import { Asterisk } from 'lucide-react'

const tecnologias = ['React', 'CSS', 'Tailwind CSS', 'HTML', 'Git', 'Javascript', 'python', 'sql']

function Grupo({ escondido }) {
  return (
    <ul className="flex shrink-0" aria-hidden={escondido}>
      {[...tecnologias, ...tecnologias, ...tecnologias].map((nome, i) => (
        <li key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {nome}
          <Asterisk size={13} strokeWidth={3} />
        </li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-linear-to-r from-[#fc6d95] via-white to-[#fc6d95] py-3 font-semibold uppercase text-black text-xs dark:from-[#ed6d91] dark:via-[#171616] dark:to[#ed6d91] dark:text-white">
      <div className="marquee flex w-max">
        <Grupo />
        <Grupo escondido />
      </div>
    </div>
  )
}
