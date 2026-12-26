import { ArrowUpRight } from 'lucide-react'
import Revelar from './Revelar'
import { projetos, textosProjetos } from '../dadosProjetos'

export default function Projetos({ idioma = 'pt' }) {
  const t = textosProjetos[idioma]

  return (
    <section id="projetos" className="overflow-x-clip px-6 py-24 md:px-[9vw]">
      <Revelar>
        <h2 className="mx-auto w-fit scale-x-125 text-center text-[clamp(2.5rem,4.5vw,6rem)] font-bold uppercase leading-none tracking-tight">
          {t.titulo}
        </h2>
      </Revelar>

      <div className="mt-14 grid gap-x-[2.5vw] gap-y-16 md:grid-cols-3">
        {projetos.map((projeto, i) => (
          <Revelar key={projeto.imagem} atraso={(i % 3) * 120}>
            <article>
              <h3 className="mb-4 text-center text-[clamp(1rem,1.3vw,1.35rem)]">
                <span className="font-bold">{projeto.nome[idioma]}</span>{' '}
                <span className="font-normal">{projeto.ano}</span>
              </h3>

              <img
                src={projeto.imagem.startsWith('http') ? projeto.imagem : `${import.meta.env.BASE_URL}${projeto.imagem}`}
                alt={projeto.nome[idioma]}
                className="aspect-[5/3] w-full object-cover saturate-[0.1] transition duration-500 hover:saturate-125"
              />

              <p className="mt-4 text-left text-[clamp(0.9rem,1vw,1.05rem)] leading-relaxed opacity-75">
                {projeto.descricao[idioma]}
              </p>

              <h4 className="mt-4 text-sm font-semibold">{t.tecnologias}</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {projeto.tecnologias.map((tecnologia) => (
                  <li key={tecnologia} className="rounded-full border border-current px-3 py-1 text-xs font-medium">
                    {tecnologia}
                  </li>
                ))}
              </ul>

              {projeto.link && (
                <a
                  href={projeto.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 ml-auto flex w-fit items-center gap-1 text-base font-semibold underline-offset-4 hover:underline"
                >
                  {t.ver}
                  <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
