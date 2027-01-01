// Tudo o que muda com frequência fica aqui.
export const contato = {
  whatsapp: '5517981646753',
  email: 'gustavohpgaspar@gmail.com',
};

// video: id do vídeo no player do Behance.
// Para usar um arquivo próprio, coloque em assets/videos e preencha "arquivo" (ex.: 'assets/videos/neon.mp4').
const capa = (f) => `https://mir-s3-cdn-cf.behance.net/projects/max_808/${f}`;
const be = (p) => `https://www.behance.net/gallery/${p}`;

export const reel = { titulo: 'Showreel', videos: [{ video: 'Uyu-Fq75gnX' }], link: be('239614449/Apresentacao-projetos') };

export const projetos = [
  { titulo: 'Olho, lua e cidade', tipo: 'Motion em 2D', nota: 'Estudos do curso Layer Lemonade', cor: '#1b1440',
    capa: capa('5189be205393689.Y3JvcCwxMTM2LDg4OSwyMTksMA.png'), link: be('205393689/Projetos-feitos-em-Curso'),
    videos: [{ video: 'UAZGueo9Nie' }, { video: 'Mb7ooQoeft7' }, { video: 'VoF6nKdbB2d' }] },
  { titulo: 'Letreiro de neon', tipo: 'Efeitos e luz', nota: 'Parede de tijolo, luz e o boneco aceso', cor: '#2b2b2b',
    capa: capa('7eed75206702535.Y3JvcCw4MjUsNjQ1LDAsMA.png'), link: be('206702535/Efeito-de-Neon'), videos: [{ video: '2yBL5S4jUM3' }] },
  { titulo: 'Meia marionete', tipo: 'Animação de personagem', nota: 'Três palavras sorteadas viraram uma história', cor: '#5bc8bd',
    capa: capa('aa6e6b205393467.Y3JvcCwxMTM5LDg5MSwyNTYsMA.png'), link: be('205393467/Usei-3-palavras-aleatorias-para-uma-animacao'), videos: [{ video: 'SUjICcwhNnD' }] },
  { titulo: 'Motion e letras', tipo: 'Tipografia animada', nota: 'Cada palavra se move como o que ela diz', cor: '#8fabf7',
    capa: capa('455c12205393097.Y3JvcCwxMTM0LDg4NywzMzEsMA.png'), link: be('205393097/Motion-e-Letras'), videos: [{ video: 'UeNAyL_Eigs' }] },
  { titulo: 'Play, music everywhere', tipo: 'Personagem e marca', nota: 'Rig de marionete feito em curso', cor: '#000',
    capa: capa('72b301208141725.Y3JvcCw4MDgsNjMyLDAsMA.png'), link: be('208141725/Projeto-Marionete-Curso'), videos: [{ video: '4eoK9fFVhFM' }] },
  { titulo: 'De uma cena à outra', tipo: 'Transições', nota: 'Dez segundos sem nenhum corte seco', cor: '#333',
    capa: capa('22803b205393853.Y3JvcCwxMTMwLDg4NCwyMjEsMA.png'), link: be('205393853/Motion-de-Transicao'), videos: [{ video: '-ZSnF-7AxtS' }] },
  { titulo: 'Quem sou eu?', tipo: 'Edição de vídeo', nota: 'Três vídeos: quem sou, o que faço, como aprendi', cor: '#fff',
    capa: capa('ed274e257471851.Y3JvcCwyODgwLDIyNTIsMCwzMTM.jpg'), link: be('257471851/Quem-sou-eu-Com-oque-trabalho-E-como-aprendi'),
    videos: [{ video: '4KY5xenkuZo' }, { video: '9vPIQjijxrF' }, { video: 'QLaAyVSs_5R' }] },
];
