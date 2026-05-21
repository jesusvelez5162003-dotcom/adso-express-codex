const gameData = {
  name: 'Away',
  tagline: 'Sobrevive, descubre y encuentra el camino de regreso.',
  presentation:
    'Away es un videojuego de aventura y supervivencia en desarrollo, pensado para jugadores que disfrutan explorar mundos misteriosos, tomar decisiones y descubrir una historia poco a poco.',
  story:
    'En Away, el protagonista despierta lejos de todo lo que conoce. Un lugar desconocido, silencioso y lleno de rastros antiguos lo obliga a avanzar, recolectar recursos y resolver los secretos que explican como llego alli.',
  assets: {
    logo: '/assets/logo.png',
    background: '/assets/fondo.png'
  },
  callsToAction: {
    register: 'Registrate para recibir novedades del desarrollo.',
    donate: 'Apoya el proyecto para ayudar a mejorar arte, sonido y pruebas.',
    earlyAccess: 'Entra antes que otros jugadores y ayuda a construir la mejor version de Away.'
  }
};

const gallery = [
  {
    id: 1,
    title: 'Primer vistazo',
    description: 'Imagen de ambiente principal del mundo de Away.',
    image: '/assets/imagen1.png'
  },
  {
    id: 2,
    title: 'Exploracion',
    description: 'Escenario pensado para mostrar exploracion, misterio y avance.',
    image: '/assets/imagen2.png'
  },
  {
    id: 3,
    title: 'Peligro cercano',
    description: 'Concepto visual para momentos de tension dentro del juego.',
    image: '/assets/imagen3.png'
  }
];

const platforms = [
  {
    id: 1,
    name: 'PC',
    store: 'Steam',
    status: 'Proximamente',
    url: null
  },
  {
    id: 2,
    name: 'PC',
    store: 'Epic Games Store',
    status: 'Planeado',
    url: null
  },
  {
    id: 3,
    name: 'Itch.io',
    store: 'Itch.io',
    status: 'Demo en evaluacion',
    url: null
  }
];

const earlyAccessBenefits = [
  'Acceso anticipado a versiones de prueba antes del lanzamiento oficial.',
  'Participacion en encuestas para influir en mejoras de jugabilidad.',
  'Reconocimiento dentro de la comunidad inicial de Away.'
];

module.exports = {
  gameData,
  gallery,
  platforms,
  earlyAccessBenefits
};
