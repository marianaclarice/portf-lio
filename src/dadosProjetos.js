export const textosProjetos = {
  pt: { titulo: 'Projetos', tecnologias: 'Tecnologias:', ver: 'Ver demo' },
  en: { titulo: 'Projects', tecnologias: 'Technologies:', ver: 'View demo' },
}

export const projetos = [
    {
    imagem: 'estantevirtual.jpg',
    ano: '2026',
    link: '',
    nome: { pt: 'Estante Virtual' },
    descricao: {
      pt: 'Rede social inspirada no Letterboxd para logar e acompanhar livros, séries e jogos, com deploy em uma instância AWS EC2. ',
      en: '',
    },
    tecnologias: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Rest APIs', 'AWS EC2', 'GitHub Actions', ],
  },
  {
    imagem: 'projeto.png',
    ano: '2026',
    link: '',
    nome: { pt: 'Biblioteca Cultura' },
    descricao: {
      pt: 'Sistema completo de gerenciamento de biblioteca, em que funcionários gerenciam o acervo, os usuários e todo o ciclo de empréstimos, do cadastro das obras, registros de empréstimo à devolução, com histórico por usuário.',
      en: '',
  },
    tecnologias: ['Java' ,'Spring Boot', 'Thymeleaf', 'Html', 'CSS', 'PostgreSQL', 'Docker', 'Figma' ],
  },

  {
    imagem: 'mirateki.jpg',
    ano: '2025',
    link: 'https://deyvidsalvatore.github.io/Mirateki/',
    nome: { pt: 'Mirateki' },
    descricao: {
      pt: 'Protótipo de interface para uma loja fictícia de mangás, com foco no front-end: layout das páginas principais e navegação entre elas.',
      en: '',
    },
    tecnologias: ['Javascript', 'Html', 'CSS'],
  },
  {
    imagem: 'wohub.jpg',
    ano: '2024',
    link: 'https://marianaclarice.github.io/wo-hub/',
    nome: { pt: 'Wo Hub' },
    descricao: {
      pt: 'Protótipo para plataforma de aprendizado contínuo, comunidade e suporte entre mulheres dentro da área de tecnologia.',
      en: '',
    },
    tecnologias: ['Figma', 'Html', 'CSS'],
  },
  {
    imagem: 'projetoalcancar.jpg',
    ano: '2023',
    link: '',
    nome: { pt: 'Projeto Alcançar' },
    descricao: {
      pt: 'Protótipo para um aplicativo mobile de doações de comida, roupas, material escolar e higiene pessoal. Trazendo como inovação o papel de um entregador como ponte entre doadores e ONGs.',
      en: '',
    },
    tecnologias: ['Figma'],
  },
]
