import type { Language } from '@/components/year-end/Money';
import alexandrePhoto from '@/assets/church-founder-alexandre.jpg.asset.json';
import deePhoto from '@/assets/missionary-dee-mariano.jpg.asset.json';
import congregationPhoto from '@/assets/church-story-congregation.jpg.asset.json';
import musiciansPhoto from '@/assets/church-story-musicians.jpg.asset.json';

import welcomePhoto0 from '@/assets/welcome-church-vision.png.asset.json';
import welcomePhoto1 from '@/assets/welcome-auditorium.jpg.asset.json';
import welcomePhoto2 from '@/assets/welcome-ministry-moments.jpeg.asset.json';
import welcomePhoto3 from '@/assets/welcome-woman-speaking.jpeg.asset.json';
import welcomePhoto4 from '@/assets/welcome-congregation.jpeg.asset.json';
import welcomePhoto5 from '@/assets/welcome-community-moments.jpg.asset.json';
import welcomePhoto6 from '@/assets/welcome-worship-team.jpeg.asset.json';
import welcomePhoto7 from '@/assets/welcome-preaching.jpeg.asset.json';
import welcomePhoto8 from '@/assets/welcome-praise-moments.jpeg.asset.json';
import welcomePhoto9 from '@/assets/welcome-congregation-praise.jpeg.asset.json';

import pastorHeadshot from '@/assets/pastor-eneas-headshot.jpg.asset.json';
import pastorCouple from '@/assets/pastor-eneas-vand.jpeg.asset.json';
import pastorBooks from '@/assets/pastor-eneas-books.jpg.asset.json';
import pastorMinistry from '@/assets/pastor-eneas-ministry.jpg.asset.json';
import pastorPreaching from '@/assets/pastor-eneas-preaching.jpg.asset.json';
import magazineCover from '@/assets/revista-monte-calvario-2025.png.asset.json';
import gotasNews from '@/assets/gotas-de-refrigerio.png.asset.json';
import schoolNews from '@/assets/escola-lideranca-inscricoes.png.asset.json';

import leadershipPhoto0 from '@/assets/leadership-school-0704.jpg.asset.json';
import leadershipPhoto1 from '@/assets/leadership-school-0677.jpg.asset.json';
import leadershipPhoto2 from '@/assets/leadership-school-0666.jpg.asset.json';
import leadershipPhoto3 from '@/assets/leadership-school-0665.jpg.asset.json';
import leadershipPhoto4 from '@/assets/leadership-school-0663.jpg.asset.json';
import leadershipPhoto5 from '@/assets/leadership-school-0655.jpg.asset.json';
import leadershipPhoto6 from '@/assets/leadership-school-0651.jpg.asset.json';
import leadershipPhoto7 from '@/assets/leadership-school-0644.jpg.asset.json';
import leadershipPhoto8 from '@/assets/leadership-school-0642.jpg.asset.json';

type Text = Record<Language, string>;

export const siteIdentity = {
  name: { PT: 'COGIC Monte Calvário', EN: 'Mount Calvary COGIC' },
  location: { PT: 'São Paulo, Brasil', EN: 'São Paulo, Brazil' },
};

// Menu order is the owner's; every path needs a matching <Route> in src/App.tsx.
export const navigation: { path: string; label: Text }[] = [
  { path: '/our-history', label: { PT: 'Nossa História', EN: 'Our History' } },
  { path: '/media', label: { PT: 'Mídia', EN: 'Media' } },
  { path: '/partner', label: { PT: 'Seja um Parceiro', EN: 'Become a Partner' } },
  { path: '/our-pastor', label: { PT: 'Nosso Pastor', EN: 'Our Pastor' } },
  { path: '/news', label: { PT: 'Notícias', EN: 'News' } },
  { path: '/leadership-school', label: { PT: 'Escola de Liderança', EN: 'Leadership School' } },
];

// Paste a YouTube link or video ID in a slot; an empty slot shows "coming soon".
export const mediaVideos: Record<Language, string[]> = {
  PT: [
    'https://www.youtube.com/watch?v=NzOTx8RiZUQ',
    'https://www.youtube.com/watch?v=_0pI_ZyaWxI',
    'https://www.youtube.com/watch?v=miN8gHout8o',
    'https://www.youtube.com/watch?v=3lBID7awCNE',
    'https://www.youtube.com/watch?v=OIXo2cslwkY',
    'https://www.youtube.com/watch?v=RElbWlL3X5U',
  ],
  EN: [
    'https://youtu.be/HsdcqlBABCU',
    'https://www.youtube.com/watch?v=BCIfPITbPfc&t=1829s',
    'https://youtu.be/sAzkZSMpetQ',
    'https://www.youtube.com/watch?v=kP3zyv6SYag',
    'https://www.youtube.com/watch?v=Ye8peYNtxMg',
    'https://www.youtube.com/watch?v=c8RLVx0MkIM',
  ],
};

// Portuguese and English use different videos on the pastor's page.
export const pastorVideos: Record<Language, string[]> = {
  PT: ['', '', ''],
  EN: ['', '', ''],
};

export const pastor = {
  name: 'Bishop Eneas Francisco',
  localizedName: { PT: 'Bispo Eneas Francisco', EN: 'Bishop Eneas Francisco' },
  photoUrl: new URL(pastorHeadshot.url, 'https://mountcalvary.lovable.app').href,
  couplePhotoUrl: new URL(pastorCouple.url, 'https://mountcalvary.lovable.app').href,
  biography: {
    "PT": [
        "Eneas Francisco é pastor, bispo, empreendedor, escritor e executivo, com uma trajetória marcada pela dedicação à liderança cristã, à formação de pessoas e ao desenvolvimento de projetos ministeriais e empresariais. Com mais de 23 anos de experiência no ministério pastoral, foi ordenado ao ministério em 3 de agosto de 2003 pelo saudoso Bispo Samuel Moore. Ao longo de sua caminhada, consolidou uma atuação voltada à formação de líderes, ao fortalecimento da Igreja e à expansão do Reino de Deus.",
        "É Pastor Sênior da Igreja de Deus em Cristo Monte Calvário, em São Paulo, Brasil, e Bispo Auxiliar da Primeira Jurisdição da Igreja de Deus em Cristo no Brasil. Em janeiro de 2025, foi consagrado ao episcopado pelo Bispo J. D. Sheard. Sua atuação ministerial envolve liderança eclesiástica, ensino bíblico, desenvolvimento de projetos de discipulado e capacitação de pastores, líderes e empreendedores cristãos.",
        "Sua experiência ministerial possui dimensão internacional, tendo pregado e ministrado a Palavra de Deus em diferentes nações, incluindo Nigéria, África do Sul, Quênia, Moçambique, Chile, Estados Unidos da América e Emirados Árabes Unidos. Essas experiências internacionais contribuíram para ampliar sua perspectiva sobre a Igreja global e fortalecer seu compromisso com a comunhão entre lideranças cristãs de diferentes culturas e nações.",
        "Além de sua atuação como pregador e líder eclesiástico, Eneas Francisco também se destaca pelo trabalho como intérprete, tendo realizado interpretação consecutiva e facilitado a comunicação entre mais de 200 pregadores de língua inglesa e o público de língua portuguesa. Por meio desse serviço, tem contribuído para que ministros e pregadores internacionais possam compartilhar suas mensagens e ministrar a Palavra de Deus à Igreja brasileira, promovendo conexões, intercâmbio ministerial e integração entre lideranças cristãs de diferentes nações.",
        "No campo empresarial, é fundador e CEO da UPBooks Publishing, uma iniciativa editorial com atuação no Brasil e nos Estados Unidos, dedicada à publicação, produção e distribuição de livros. Com mais de uma década de experiência no mercado editorial, tem contribuído para transformar ideias e manuscritos em projetos literários, atendendo centenas de autores e desenvolvendo iniciativas de incentivo à leitura, à produção intelectual e à formação de novos escritores.",
        "Sua visão empreendedora está profundamente conectada à sua compreensão da liderança e dos princípios do Reino de Deus. Por meio de projetos de educação, comunicação, publicação e desenvolvimento de negócios, busca construir pontes entre fé, conhecimento, liderança e transformação social.",
        "Ao lado de sua esposa, a Missionária Vand Pires, participa de iniciativas ministeriais, editoriais e educacionais que alcançam diferentes públicos, especialmente por meio da produção de conteúdo cristão, literatura devocional e projetos de formação.",
        "Sua trajetória representa a convergência entre ministério, empreendedorismo e produção intelectual, com o propósito de desenvolver pessoas, fortalecer instituições e construir um legado que ultrapasse gerações."
    ],
    "EN": [
        "Eneas Francisco is a pastor, bishop, entrepreneur, author, and executive whose journey has been shaped by a dedication to Christian leadership, developing people, and advancing ministry and business projects. With more than 23 years of experience in pastoral ministry, he was ordained on August 3, 2003, by the late Bishop Samuel Moore. Throughout his journey, he has built a ministry focused on developing leaders, strengthening the Church, and expanding the Kingdom of God.",
        "He is the Senior Pastor of Mount Calvary Church of God in Christ in São Paulo, Brazil, and an Auxiliary Bishop of the First Jurisdiction of the Church of God in Christ in Brazil. In January 2025, he was consecrated to the episcopacy by Bishop J. D. Sheard. His ministry encompasses church leadership, biblical teaching, the development of discipleship projects, and equipping pastors, leaders, and Christian entrepreneurs.",
        "His ministry experience has an international reach, having preached and ministered the Word of God in various nations, including Nigeria, South Africa, Kenya, Mozambique, Chile, the United States of America, and the United Arab Emirates. These international experiences have broadened his perspective on the global Church and strengthened his commitment to fellowship among Christian leaders from different cultures and nations.",
        "In addition to his work as a preacher and church leader, Eneas Francisco is also known for his work as an interpreter, having provided consecutive interpretation and facilitated communication between more than 200 English-speaking preachers and Portuguese-speaking audiences. Through this service, he has helped international ministers and preachers share their messages and minister the Word of God to the Brazilian Church, fostering connections, ministry exchange, and collaboration among Christian leaders from different nations.",
        "In business, he is the founder and CEO of UPBooks Publishing, a publishing initiative operating in Brazil and the United States, dedicated to publishing, producing, and distributing books. With more than a decade of experience in the publishing industry, he has helped turn ideas and manuscripts into literary projects, serving hundreds of authors and developing initiatives that encourage reading, intellectual work, and the development of new writers.",
        "His entrepreneurial vision is deeply connected to his understanding of leadership and the principles of the Kingdom of God. Through projects in education, communication, publishing, and business development, he seeks to build bridges between faith, knowledge, leadership, and social transformation.",
        "Alongside his wife, Missionary Vand Pires, he takes part in ministry, publishing, and educational initiatives that reach diverse audiences, especially through Christian content, devotional literature, and training projects.",
        "His journey represents the convergence of ministry, entrepreneurship, and intellectual work, with the purpose of developing people, strengthening institutions, and building a legacy that spans generations."
    ]
},
  photos: [
    { src: new URL(pastorBooks.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Bispo Eneas Francisco com o livro Guiado por Deus', EN: 'Bishop Eneas Francisco with his book Guiado por Deus' } },
    { src: new URL(pastorMinistry.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Bispo Eneas Francisco ministrando a Palavra', EN: 'Bishop Eneas Francisco ministering the Word' } },
    { src: new URL(pastorPreaching.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Bispo Eneas Francisco pregando na Monte Calvário', EN: 'Bishop Eneas Francisco preaching at Mount Calvary' } },
  ],
};

export const magazine = { title: 'Revista Monte Calvário', url: 'https://drive.google.com/file/d/1-jzwRTpll7YqY8pAg1n1cyuWR7k7vY9B/view?usp=sharing', cover: new URL(magazineCover.url, 'https://mountcalvary.lovable.app').href };

export type NewsItem = { month: Text; title: Text; text: Text; image?: string };
// Four monthly sections; null keeps the space open until the news is supplied.
export const monthlyNews: (NewsItem | null)[] = [
  { month: { PT: 'Mensagens de fé', EN: 'Messages of faith' }, title: { PT: 'Conheça o canal Gotas de Refrigério', EN: 'Discover the Gotas de Refrigério channel' }, text: { PT: 'Um projeto da Missionária Vand Pires no YouTube, com mensagens diárias para mulheres.', EN: 'A YouTube project by Missionary Vand Pires, sharing daily messages for women.' }, image: new URL(gotasNews.url, 'https://mountcalvary.lovable.app').href },
  { month: { PT: 'Escola de Liderança', EN: 'Leadership School' }, title: { PT: 'Inscrições começam em janeiro', EN: 'Registration opens in January' }, text: { PT: 'As aulas da Escola de Liderança Monte Calvário começam em fevereiro. Desenvolva sua fé, caráter e habilidades de liderança para servir com propósito e impacto.', EN: 'Classes at Mount Calvary School of Leadership begin in February. Develop your faith, character and leadership skills to serve with purpose and impact.' }, image: new URL(schoolNews.url, 'https://mountcalvary.lovable.app').href },
  null, null,
];

export const churchStory: Record<Language, string[]> = {
  "PT": [
    "A história da COGIC Monte Calvário começou em 2015, a partir de uma visão do Bispo Ivo Mariano de estabelecer uma igreja da Church of God in Christ na região de São Mateus, zona leste de São Paulo. Para realizar essa missão, seu filho, Pastor Alexandre Mariano, assumiu o desafio de plantar e pastorear a igreja.",
    "Antes de dedicar-se ao ministério pastoral, Alexandre construiu uma carreira na música como guitarrista profissional, trabalhando com artistas como Paulo César Baruk e participando de projetos de projeção internacional, incluindo uma indicação ao Latin Grammy. Atendendo ao chamado ministerial, deixou a carreira musical para dedicar-se integralmente à obra de Deus. Ao lado de sua esposa, Missionária Dee Mariano, e de seus filhos, Isabella e João Alexandre, estabeleceu os fundamentos da COGIC Monte Calvário.",
    "Em março de 2021, a igreja enfrentou um momento de profunda tristeza com o falecimento inesperado de seu fundador, aos 45 anos, durante a pandemia. Sua partida marcou uma transição importante na história da comunidade.",
    "Em 9 de maio de 2021, o Superintendente Eneas Francisco assumiu oficialmente a liderança pastoral da COGIC Monte Calvário, em um culto de posse ministrado pelo Bispo Ivo Mariano. Amigo de Alexandre desde os 13 anos, Eneas recebeu a responsabilidade de dar continuidade à obra, preservar seu legado e conduzir a igreja em uma nova etapa de crescimento.",
    "Desde então, a igreja tem trabalhado no fortalecimento de seus ministérios, na formação de líderes, no discipulado e na ampliação de sua atuação. Entre as iniciativas está a Escola de Liderança Monte Calvário, fundamentada no Método 3:13, além de projetos de ensino, comunicação e desenvolvimento comunitário.",
    "Em março de 2025, iniciou-se o processo de aquisição de um novo templo, cujo contrato foi assinado em agosto daquele ano. A conquista representa um importante passo na expansão da igreja. O imóvel, localizado em São Mateus, conta com 11 salas, 16 banheiros, cozinha industrial, batistério, elevador e capacidade aproximada para 500 pessoas, oferecendo novas possibilidades para o desenvolvimento das atividades ministeriais e de atendimento à comunidade.",
    "Hoje, a COGIC Monte Calvário segue sua missão de anunciar o Evangelho, formar discípulos, fortalecer famílias e preparar novas gerações. Sua história reúne o legado de seu fundador, a continuidade de uma visão e o compromisso de construir um futuro de fé, serviço e transformação."
  ],
  "EN": [
    "The story of Mount Calvary COGIC began in 2015 with Bishop Ivo Mariano’s vision to establish a Church of God in Christ congregation in São Mateus, on the east side of São Paulo. To fulfill this mission, his son, Pastor Alexandre Mariano, took on the challenge of planting and pastoring the church.",
    "Before dedicating himself to pastoral ministry, Alexandre built a career in music as a professional guitarist, working with artists such as Paulo César Baruk and taking part in internationally recognized projects, including a Latin Grammy nomination. Answering the call to ministry, he left his music career to devote himself fully to God’s work. Alongside his wife, Missionary Dee Mariano, and their children, Isabella and João Alexandre, he laid the foundations of Mount Calvary COGIC.",
    "In March 2021, the church experienced a time of profound sorrow with the unexpected passing of its founder at the age of 45 during the pandemic. His passing marked an important transition in the life of the congregation.",
    "On May 9, 2021, Superintendent Eneas Francisco officially assumed the pastoral leadership of Mount Calvary COGIC in an installation service led by Bishop Ivo Mariano. A friend of Alexandre since the age of 13, Eneas was entrusted with continuing the work, preserving his legacy, and guiding the church into a new season of growth.",
    "Since then, the church has worked to strengthen its ministries, develop leaders, deepen discipleship, and expand its reach. Its initiatives include the Mount Calvary School of Leadership, founded on the 3:13 Method, as well as projects in teaching, communication, and community development.",
    "In March 2025, the process of acquiring a new church building began, with the purchase agreement signed in August of that year. This milestone represents an important step in the church’s expansion. Located in São Mateus, the property has 11 rooms, 16 restrooms, a commercial kitchen, a baptistry, an elevator, and seating for approximately 500 people, opening new possibilities for ministry activities and service to the community.",
    "Today, Mount Calvary COGIC continues its mission to proclaim the Gospel, make disciples, strengthen families, and prepare new generations. Its story brings together its founder’s legacy, the continuation of a vision, and a commitment to building a future of faith, service, and transformation."
  ]
};

export const churchStoryHeading: Text = { PT: 'Nossa história, nossa fé, nosso legado', EN: 'Our story, our faith, our legacy' };
export const churchStoryClosing: Text = {
  PT: 'COGIC Monte Calvário — Uma história de fé, um legado de gerações e uma missão que continua.',
  EN: 'Mount Calvary COGIC — A story of faith, a legacy across generations, and a mission that continues.',
};

// Absolute Lovable URLs keep these owner-supplied photographs available on Netlify too.
export const churchStoryPhotos: { src: string; caption: Text }[] = [
  { src: new URL(alexandrePhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Pastor Alexandre Mariano', EN: 'Pastor Alexandre Mariano' } },
  { src: new URL(deePhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Missionária Dee Mariano', EN: 'Missionary Dee Mariano' } },
  { src: new URL(congregationPhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade em adoração', EN: 'Our congregation in worship' } },
  { src: new URL(musiciansPhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Músicos da igreja', EN: 'Church musicians' } },
];

export const leadershipSchool = {
  "name": {
    "PT": "Escola de Liderança Monte Calvário",
    "EN": "Mount Calvary School of Leadership"
  },
  "tagline": {
    "PT": "MC 3:13 — Chamados para o Monte. Preparados para Liderar. Enviados para Transformar.",
    "EN": "MC 3:13 — Called to the Mountain. Prepared to Lead. Sent to Transform."
  },
  "description": {
    "PT": {
      "intro": [
        "A Escola de Liderança Monte Calvário é um projeto de formação, capacitação e desenvolvimento de líderes fundamentado nos princípios bíblicos e inspirado nas experiências e nos ensinamentos encontrados nos montes das Escrituras Sagradas.",
        "Mais do que uma escola de formação ministerial, é uma iniciativa que busca preparar pessoas para exercerem uma liderança relevante, íntegra, responsável e transformadora, tanto no ambiente eclesiástico quanto na família, na sociedade, no empreendedorismo e nas diferentes esferas de influência.",
        "Sua metodologia é estruturada em uma jornada de aprendizado composta por uma aula introdutória sobre os fundamentos da liderança e doze experiências bíblicas representadas por montes. Cada monte apresenta uma dimensão essencial da formação de um líder, abordando princípios, desafios, decisões e experiências que contribuem para o desenvolvimento de uma liderança saudável e comprometida com os valores do Reino de Deus."
      ],
      "introductoryLesson": {
        "title": "Aula 1 — Introdução à Liderança",
        "text": "Uma abordagem sobre os fundamentos da liderança, sua origem, propósito, responsabilidades e desafios. O aluno será conduzido a compreender que liderar vai além de ocupar uma posição: significa assumir responsabilidades, influenciar pessoas e servir a um propósito."
      },
      "methodology": [
        {
          "title": "Monte 01 — ARARATE | RECOMEÇO",
          "text": "Recomeços, reconstrução e liderança depois da tempestade."
        },
        {
          "title": "Monte 02 — MORIÁ | ENTREGA",
          "text": "Fé, obediência e as decisões que custam algo ao líder."
        },
        {
          "title": "Monte 03 — SINAI | VALORES",
          "text": "Princípios, alianças e a cultura que sustentam uma comunidade."
        },
        {
          "title": "Monte 04 — HOREBE | CHAMADO",
          "text": "O encontro que revela identidade, missão e responsabilidade."
        },
        {
          "title": "Monte 05 — NEBO | SUCESSÃO",
          "text": "Visão de longo prazo e a arte de preparar quem continuará."
        },
        {
          "title": "Monte 06 — GERIZIM E EBAL | ESCOLHAS",
          "text": "Consequências, responsabilidade e liderança diante de decisões."
        },
        {
          "title": "Monte 07 — CARMELO | CORAGEM",
          "text": "Confronto, convicção e posicionamento em tempos de pressão."
        },
        {
          "title": "Monte 08 — SIÃO | GOVERNO",
          "text": "Estrutura, gestão e a construção de um lugar para todos."
        },
        {
          "title": "Monte 09 — BEM-AVENTURANÇAS | CARÁTER",
          "text": "O caráter do líder que serve e influencia pelo exemplo."
        },
        {
          "title": "Monte 10 — HERMOM | TRANSFORMAÇÃO",
          "text": "Revelação, perspectiva e o retorno ao vale com propósito."
        },
        {
          "title": "Monte 11 — OLIVEIRAS | RENÚNCIA",
          "text": "Solidão da liderança, oração e decisões no momento decisivo."
        },
        {
          "title": "Monte 12 — CALVÁRIO | SERVIÇO",
          "text": "Amor sacrificial, liderança servidora e o envio para transformar."
        }
      ],
      "sections": [
        {
          "title": "NOSSO PROPÓSITO",
          "content": [
            {
              "text": "A Escola de Liderança Monte Calvário tem como propósito formar uma geração de líderes preparados para servir à Igreja, influenciar a sociedade e desenvolver seus respectivos campos de atuação com excelência e responsabilidade."
            },
            {
              "text": "Entre seus principais objetivos estão:"
            },
            {
              "bullets": [
                "Formar líderes comprometidos com os valores do Reino de Deus.",
                "Capacitar pastores, ministros, líderes de departamentos e servidores da igreja.",
                "Desenvolver competências de liderança, administração, gestão de pessoas e tomada de decisões.",
                "Preparar líderes para os desafios contemporâneos da Igreja e da sociedade.",
                "Despertar vocações, fortalecer talentos e desenvolver novas lideranças.",
                "Promover uma cultura de excelência, integridade, responsabilidade e serviço.",
                "Desenvolver uma visão de liderança que alcance a família, os negócios, a comunidade e o ministério.",
                "Preparar líderes para construir legados e desenvolver sucessores."
              ]
            },
            {
              "text": "Acreditamos que uma igreja saudável precisa formar continuamente novos líderes, pessoas capazes de ensinar, administrar, servir, empreender e influenciar positivamente sua geração."
            }
          ]
        },
        {
          "title": "FORMATO E EXPANSÃO",
          "content": [
            {
              "text": "Atualmente, a Escola de Liderança Monte Calvário funciona no formato presencial, proporcionando aos alunos uma experiência de aprendizado, comunhão, interação e acompanhamento direto."
            },
            {
              "text": "Como parte de seu projeto de expansão, a escola também contará com uma modalidade online, permitindo alcançar alunos de outras cidades, estados e países."
            },
            {
              "text": "A expansão digital possibilitará a formação de novas turmas, a disponibilização de conteúdos educacionais e a construção de uma plataforma permanente de desenvolvimento de líderes, ampliando o alcance da metodologia MC 3:13."
            }
          ]
        },
        {
          "title": "SUSTENTABILIDADE E GERAÇÃO DE RENDA PARA A IGREJA",
          "content": [
            {
              "text": "A Escola de Liderança Monte Calvário também integra uma visão estratégica de sustentabilidade institucional."
            },
            {
              "text": "Além de sua missão espiritual e educacional, a escola tem como meta consolidar-se como uma unidade de geração de receitas para a Igreja Monte Calvário."
            },
            {
              "text": "Por meio de matrículas, mensalidades, cursos, programas de formação, turmas especiais e conteúdos educacionais, a escola buscará desenvolver uma operação financeiramente sustentável, capaz de gerar recursos recorrentes para a instituição."
            },
            {
              "text": "Os resultados financeiros da escola contribuirão para:"
            },
            {
              "bullets": [
                "Fortalecer a saúde financeira da Igreja Monte Calvário.",
                "Apoiar a manutenção e o funcionamento da estrutura física da igreja.",
                "Financiar atividades ministeriais, missionárias e sociais.",
                "Investir na formação de novos líderes e servidores.",
                "Ampliar os projetos e iniciativas institucionais.",
                "Criar novas oportunidades de crescimento e expansão."
              ]
            },
            {
              "text": "Nossa visão é que a educação cristã também pode ser um instrumento de sustentabilidade para a Igreja. Ao formar pessoas, desenvolver competências e oferecer conhecimento de qualidade, a escola poderá cumprir sua missão educacional e, simultaneamente, contribuir para o fortalecimento econômico da instituição que a mantém."
            }
          ]
        },
        {
          "title": "NOSSA VISÃO",
          "content": [
            {
              "text": "Ser uma referência em formação de líderes cristãos, desenvolvendo uma metodologia bíblica própria, com alcance presencial e digital, capaz de preparar uma nova geração de líderes para servir à Igreja, transformar a sociedade e estabelecer os valores do Reino de Deus em todas as esferas da vida."
            }
          ]
        }
      ]
    },
    "EN": {
      "intro": [
        "The Mount Calvary School of Leadership is a leadership formation, training and development project grounded in biblical principles and inspired by the experiences and teachings found on the mountains of Scripture.",
        "More than a school for ministerial training, it is an initiative that prepares people to exercise relevant, upright, responsible and transformative leadership in the church, the family, society, entrepreneurship and different spheres of influence.",
        "Its methodology follows a learning journey consisting of an introductory lesson on the foundations of leadership and twelve biblical experiences represented by mountains. Each mountain presents an essential dimension of a leader’s formation, exploring principles, challenges, decisions and experiences that contribute to healthy leadership committed to the values of the Kingdom of God."
      ],
      "introductoryLesson": {
        "title": "Lesson 1 — Introduction to Leadership",
        "text": "An exploration of the foundations of leadership, its origin, purpose, responsibilities and challenges. Students will be guided to understand that leading goes beyond holding a position: it means taking responsibility, influencing people and serving a purpose."
      },
      "methodology": [
        {
          "title": "Mountain 01 — ARARAT | NEW BEGINNINGS",
          "text": "New beginnings, rebuilding and leadership after the storm."
        },
        {
          "title": "Mountain 02 — MORIAH | SURRENDER",
          "text": "Faith, obedience and decisions that cost the leader something."
        },
        {
          "title": "Mountain 03 — SINAI | VALUES",
          "text": "Principles, covenants and the culture that sustains a community."
        },
        {
          "title": "Mountain 04 — HOREB | CALLING",
          "text": "The encounter that reveals identity, mission and responsibility."
        },
        {
          "title": "Mountain 05 — NEBO | SUCCESSION",
          "text": "Long-term vision and the art of preparing those who will carry on."
        },
        {
          "title": "Mountain 06 — GERIZIM AND EBAL | CHOICES",
          "text": "Consequences, responsibility and leadership in the face of decisions."
        },
        {
          "title": "Mountain 07 — CARMEL | COURAGE",
          "text": "Confrontation, conviction and taking a stand under pressure."
        },
        {
          "title": "Mountain 08 — ZION | GOVERNANCE",
          "text": "Structure, management and building a place for everyone."
        },
        {
          "title": "Mountain 09 — BEATITUDES | CHARACTER",
          "text": "The character of a leader who serves and influences by example."
        },
        {
          "title": "Mountain 10 — HERMON | TRANSFORMATION",
          "text": "Revelation, perspective and returning to the valley with purpose."
        },
        {
          "title": "Mountain 11 — OLIVES | SELF-DENIAL",
          "text": "The solitude of leadership, prayer and decisions at the decisive moment."
        },
        {
          "title": "Mountain 12 — CALVARY | SERVICE",
          "text": "Sacrificial love, servant leadership and being sent to transform."
        }
      ],
      "sections": [
        {
          "title": "OUR PURPOSE",
          "content": [
            {
              "text": "The Mount Calvary School of Leadership seeks to form a generation of leaders prepared to serve the Church, influence society and develop their respective fields of work with excellence and responsibility."
            },
            {
              "text": "Its main objectives include:"
            },
            {
              "bullets": [
                "Form leaders committed to the values of the Kingdom of God.",
                "Equip pastors, ministers, department leaders and church servants.",
                "Develop skills in leadership, administration, people management and decision-making.",
                "Prepare leaders for the contemporary challenges facing the Church and society.",
                "Awaken callings, strengthen talents and develop new leaders.",
                "Promote a culture of excellence, integrity, responsibility and service.",
                "Develop a vision of leadership that reaches the family, business, community and ministry.",
                "Prepare leaders to build legacies and develop successors."
              ]
            },
            {
              "text": "We believe that a healthy church must continually develop new leaders: people able to teach, administer, serve, undertake new ventures and positively influence their generation."
            }
          ]
        },
        {
          "title": "FORMAT AND EXPANSION",
          "content": [
            {
              "text": "The Mount Calvary School of Leadership currently operates in person, offering students an experience of learning, fellowship, interaction and direct guidance."
            },
            {
              "text": "As part of its expansion project, the school will also offer an online option, reaching students in other cities, states and countries."
            },
            {
              "text": "Digital expansion will enable new classes, the availability of educational content and the development of a permanent platform for leadership development, extending the reach of the MC 3:13 methodology."
            }
          ]
        },
        {
          "title": "SUSTAINABILITY AND INCOME GENERATION FOR THE CHURCH",
          "content": [
            {
              "text": "The Mount Calvary School of Leadership is also part of a strategic vision for institutional sustainability."
            },
            {
              "text": "Alongside its spiritual and educational mission, the school aims to establish itself as a revenue-generating unit for Mount Calvary Church."
            },
            {
              "text": "Through enrollment fees, monthly tuition, courses, training programs, special classes and educational content, the school will seek to develop a financially sustainable operation capable of generating recurring resources for the institution."
            },
            {
              "text": "The school’s financial results will help to:"
            },
            {
              "bullets": [
                "Strengthen the financial health of Mount Calvary Church.",
                "Support the maintenance and operation of the church’s physical facilities.",
                "Fund ministry, missionary and social activities.",
                "Invest in the development of new leaders and servants.",
                "Expand institutional projects and initiatives.",
                "Create new opportunities for growth and expansion."
              ]
            },
            {
              "text": "Our vision is that Christian education can also be an instrument of sustainability for the Church. By developing people and skills and offering quality knowledge, the school can fulfill its educational mission while contributing to the economic strength of the institution that sustains it."
            }
          ]
        },
        {
          "title": "OUR VISION",
          "content": [
            {
              "text": "To become a reference in Christian leadership formation, developing our own biblical methodology with in-person and digital reach, capable of preparing a new generation of leaders to serve the Church, transform society and establish the values of the Kingdom of God in every sphere of life."
            }
          ]
        }
      ]
    }
  }
,
  photos: [
    { src: new URL(leadershipPhoto0.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Participação e troca de experiências em sala de aula", "EN": "Participation and shared experiences in the classroom"} },
    { src: new URL(leadershipPhoto1.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Ensino e diálogo sobre liderança", "EN": "Teaching and discussion about leadership"} },
    { src: new URL(leadershipPhoto2.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Aluno com o material da metodologia MC 3:13", "EN": "Student with MC 3:13 methodology material"} },
    { src: new URL(leadershipPhoto3.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Anotações durante a aula", "EN": "Taking notes during class"} },
    { src: new URL(leadershipPhoto4.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Estudo bíblico na formação de líderes", "EN": "Bible study in leadership training"} },
    { src: new URL(leadershipPhoto5.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Aluna acompanhando o ensino", "EN": "Student listening to the teaching"} },
    { src: new URL(leadershipPhoto6.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Turma reunida para aprender", "EN": "Class gathered to learn"} },
    { src: new URL(leadershipPhoto7.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Atenção e reflexão durante a aula", "EN": "Attention and reflection during class"} },
    { src: new URL(leadershipPhoto8.url, 'https://mountcalvary.lovable.app').href, caption: {"PT": "Formação presencial na Escola de Liderança", "EN": "In-person training at the School of Leadership"} }
  ]
};

/** Turns a YouTube link (watch, youtu.be, shorts, embed) or bare ID into an embed URL; '' when it is not one. */
export function youtubeEmbedUrl(input: string) {
  const value = input.trim();
  const id = /^[\w-]{11}$/.test(value)
    ? value
    : value.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : '';
}

export const homePhotos: { src: string; caption: Text }[] = [
  { src: new URL(welcomePhoto0.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Monte Calvário: um milagre em movimento', EN: 'Mount Calvary: a miracle in motion' } },
  { src: new URL(welcomePhoto1.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade reunida', EN: 'Our community gathered together' } },
  { src: new URL(welcomePhoto2.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Momentos do ministério', EN: 'Ministry moments' } },
  { src: new URL(welcomePhoto3.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Uma mensagem de fé', EN: 'A message of faith' } },
  { src: new URL(welcomePhoto4.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Juntos em comunhão', EN: 'Together in fellowship' } },
  { src: new URL(welcomePhoto5.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Vida em comunidade', EN: 'Life in community' } },
  { src: new URL(welcomePhoto6.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa equipe de louvor', EN: 'Our worship team' } },
  { src: new URL(welcomePhoto7.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'A Palavra compartilhada', EN: 'Sharing the Word' } },
  { src: new URL(welcomePhoto8.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Momentos de adoração', EN: 'Moments of worship' } },
  { src: new URL(welcomePhoto9.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade em louvor', EN: 'Our community in praise' } },
 ];

export type ChurchEvent = { title: Text; day: Text; time?: string; location?: Text };
// Only publish actual schedule details supplied by the church.
export const churchEvents: ChurchEvent[] = [
  { title: { PT: 'Culto da Família', EN: 'Family Worship Service' }, day: { PT: 'Domingos', EN: 'Sundays' }, time: '10:00' },
  { title: { PT: 'Culto da Palavra', EN: 'Word Service' }, day: { PT: 'Quartas-feiras', EN: 'Wednesdays' }, time: '20:00' },
  { title: { PT: 'Ceia do Senhor', EN: 'The Lord’s Supper' }, day: { PT: 'Primeiro domingo do mês', EN: 'First Sunday of the month' } },
  { title: { PT: 'Culto Evangelístico', EN: 'Evangelistic Service' }, day: { PT: 'Segundo domingo do mês', EN: 'Second Sunday of the month' } },
  { title: { PT: 'Consagração e escola de líderes', EN: 'Consecration and Leadership School' }, day: { PT: 'Primeiro sábado do mês', EN: 'First Saturday of the month' } },
];
