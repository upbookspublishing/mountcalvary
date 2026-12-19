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

type Text = Record<Language, string>;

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
  name: 'Mount Calvary School of Leadership',
  photoUrls: ['', '', ''],
  methodology: { PT: [] as { title: string; text: string }[], EN: [] as { title: string; text: string }[] },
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
