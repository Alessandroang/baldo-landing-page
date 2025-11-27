export type Credit = {
  title: string
  role: string
  year: string
}

export const content = {
  name: 'Andrea Baldoffei',
  role: 'Attore • Teatro • Cinema • TV',
  profileImage: '/images/photo7.jpg',
  galleryImages: [
    '/images/photo1.jpg',
    '/images/photo2.jpg',
    '/images/photo3.jpg',
    '/images/photo4.jpg',
    '/images/photo5.jpg',
    '/images/photo6.jpg',
    '/images/photo7.jpg',
    '/images/photo8.jpg',
    '/images/photo9.jpg',
    '/images/photo10.jpg',
    '/images/photo11.jpg'
  ],
  spotlight: [
    { image: '/images/photo1.jpg', title: 'Ritratto', text: 'Scatto promozionale in studio, luce morbida e taglio cinematografico.' },
    { image: '/images/photo4.jpg', title: 'On Location', text: 'Riprese in esterna per una produzione indipendente ambientata in città.' },
    { image: '/images/photo3.jpg', title: 'Palcoscenico', text: 'Momento live in scena con compagnia, intensità e presenza scenica.' },
    { image: '/images/photo2.jpg', title: 'Backstage', text: 'Durante le riprese di un corto drammatico, direzione attoriale sul set.' }
  ],
  bio: [
    'Attore professionista con esperienza in teatro, cinema e televisione. Formazione accademica completa e lavoro con compagnie e registi tra Italia ed Europa.',
    'Specializzato in ruoli drammatici e contemporanei, con attenzione a movimento scenico, improvvisazione e costruzione del personaggio. Disponibile per casting, tour e progetti audiovisivi.'
  ],
  credits: [
    { title: 'Sotto le Luci', role: 'Protagonista', year: '2023' },
    { title: 'Linea di Confine', role: 'Co-protagonista', year: '2022' },
    { title: 'Palcoscenico', role: 'Ensemble', year: '2021' },
    { title: 'Città di Notte', role: 'Cameo', year: '2020' }
  ] as Credit[]
}