import { Fragment } from 'react'
import Digitacao from './Digitacao'
import Revelar from './Revelar'
import { textosSobre } from '../textosSobre'

const codigos = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

const idiomas = [
  { chave: 'portugues', nivel: 6 },
  { chave: 'ingles', nivel: 5 },
  { chave: 'frances', nivel: 2 },
]

const stack = [
  { chave: 'linguagens', itens: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'] },
  { chave: 'frontend', itens: ['React', 'CSS', 'Tailwind CSS', 'HTML'] },
  {
    chave: 'ferramentas',
    itens: ['Docker', 'PostgreSQL', 'SQLite', 'Git', 'GitHub Actions', 'Claude Code'],
  },
]

const subtitulo = 'text-[clamp(1.15rem,2vw,1.9rem)] font-semibold uppercase'
const divisoria = 'border-t border-black/50'

function Bolinhas({ nivel, nomes }) {
  return (
    <div className="flex">
      {codigos.map((codigo, i) => (
        <span
          key={codigo}
          tabIndex={0}
          aria-label={`${codigo} ${nomes[i]}`}
          className="group relative cursor-help p-[3px] outline-none"
        >
          <span
            className={`block size-3 rounded-full transition duration-200 group-hover:scale-150 group-focus-visible:scale-150 ${
              i < nivel ? 'bg-[#3b1730]' : 'bg-gray-500/60'
            }`}
          />
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs font-medium normal-case text-white opacity-0 shadow-lg transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            {codigo} · {nomes[i]}
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Sobre({ idioma = 'pt' }) {
  const t = textosSobre[idioma]
  const saudacao = `${t.saudacao}  ${t.nome}`

  return (
    <section
      id="sobre"
      className="min-h-svh overflow-x-clip bg-[#fc6d95] px-6 md:px-[12vw] pb-24 pt-24 text-black dark:bg-[#ed6d91] dark:text-[#ffebf3]"
    >
      <Digitacao
        key={idioma}
        texto={saudacao}
        className="w-fit pr-[1ch] text-[clamp(1.5rem,3.5vw,3.5rem)] font-semibold"
      />

      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,24%)_1fr] md:gap-0">
        <Revelar className="md:pr-[2.5vw]">
          <div className="max-w-80 overflow-hidden rounded-2xl shadow-lg shadow-black/10">
            <img
              src={`${import.meta.env.BASE_URL}foto.png`}
              alt={t.nome}
              className="aspect-square w-full object-cover grayscale transition duration-500 hover:grayscale-15"
            />
          </div>
          <p className="mt-4 max-w-80 text-[clamp(0.85rem,1.15vw,1.1rem)] leading-relaxed">{t.bio}</p>
        </Revelar>

        <div className="md:border-l md:border-black/50">
          <Revelar className="flex flex-wrap items-center gap-x-10 gap-y-4 pb-7 md:pl-[3vw]">
            <h3 className={`${subtitulo} w-full lg:mr-4 lg:w-auto`}>{t.idiomas}</h3>
            {idiomas.map(({ chave, nivel }) => (
              <div
                key={chave}
                className="flex items-center gap-2 text-[clamp(0.8rem,1.1vw,1.05rem)] font-semibold uppercase"
              >
                {t[chave]}
                <Bolinhas nivel={nivel} nomes={t.niveis} />
              </div>
            ))}
          </Revelar>

          <div className={divisoria} />

          <Revelar className="py-7 md:pl-[3vw]">
            <h3 className={subtitulo}>{t.stack}</h3>
            <dl className="mt-3 space-y-2 text-[clamp(0.8rem,1.1vw,1.05rem)] font-semibold uppercase">
              {stack.map(({ chave, itens }) => (
                <div key={chave}>
                  <dt className="inline font-bold">{t[chave]}: </dt>
                  <dd className="inline font-semibold">
                    {itens.map((item, i) => (
                      <Fragment key={item}>
                        <span className="whitespace-nowrap">
                          <span className="inline-block rounded-xs transition duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-[#F48FCD] hover:shadow-[0_0_0_3px_black]">
                            {item}
                          </span>
                          {i < itens.length - 1 && ','}
                        </span>{' '}
                      </Fragment>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Revelar>

          <div className={divisoria} />

          <div className="pt-7 md:pl-[3vw]">
            <Revelar>
              <h3 className={subtitulo}>{t.formacao}</h3>
            </Revelar>
            <ol className="mt-5">
              {t.experiencias.map((item, i) => (
                <li key={i}>
                  <Revelar atraso={i * 100}>
                    <div className="group relative pb-8 pl-8">
                      <span className="absolute bottom-0 left-[5px] top-5 border-l-2 border-dotted border-[#3b1730]/70" />
                      <span className="absolute left-0 top-1.5 size-3 rounded-full bg-[#3b1730] ring-black/15 transition-all duration-300 group-hover:scale-125 group-hover:ring-8" />
                      <div className="rounded-xl px-3 py-1 transition duration-300">
                        <h4 className="text-[clamp(0.9rem,1.3vw,1.25rem)] font-semibold uppercase">
                          {item.titulo}
                        </h4>
                        <p className="text-[clamp(0.85rem,1.15vw,1.1rem)] font-semibold uppercase">
                          {item.local} · {item.periodo}
                        </p>
                        <p className="mt-1 max-w-xl text-[clamp(0.85rem,1.1vw,1.05rem)]">{item.descricao}</p>
                      </div>
                    </div>
                  </Revelar>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
