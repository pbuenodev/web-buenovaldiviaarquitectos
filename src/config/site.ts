// Datos de la oficina y de contacto. Es el único lugar donde se cambian.
// PROVISIONAL: las redes son de relleno hasta que el cliente entregue las reales.

export const sitio = {
  nombre: 'Bueno Valdivia Arquitectos',
  descripcion: 'Portafolio de obras de Bueno Valdivia Arquitectos. Chile, más de 30 años de trayectoria.',
  lema: 'Chile · Más de 30 años',
  // Se listan bajo el nombre de la oficina en la portada del inicio.
  integrantes: ['Pablo A. Bueno Orellana', 'Teresa Y. Valdivia Ponce', 'Bruno A. Bueno Valdivia'],
  // Sección «Quiénes somos» del inicio, con el texto del cliente (diciembre de 2026): una frase destacada, el texto
  // y tres datos clave. Cada dato aparece una sola vez: lo que está en los datos clave no se repite en el texto.
  presentacion: {
    destacada: 'Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.',
    parrafos: [
      // Lo que no dicen los datos clave: la formación, el año de inicio y la calidad de revisores van solo en ellos.
      'Somos una oficina de arquitectos que diseña viviendas, oficinas y establecimientos educacionales, entre otros.',
    ],
    // Cada dato se lee en el orden en que se escribe: `antes`, la cifra o el logo, y `despues`.
    datos: [
      { antes: 'Diseñando desde', cifra: '1994' },
      { logo: 'universidad-de-chile', despues: 'Titulados en 1993 y 2024' },
      { cifra: 'Revisores', despues: 'de Primera Categoría' },
    ] as { antes?: string; cifra?: string; logo?: 'universidad-de-chile'; despues?: string }[],
  },
  // Dirección y correo de la oficina: se muestran en el pie de todas las páginas.
  direccion: 'Comandante Whiteside 4903, oficina 402, San Miguel, Santiago',
  // Lo que busca el mapa del pie (sin la oficina, que no ayuda a ubicar el edificio).
  mapa: { consulta: 'Comandante Whiteside 4903, San Miguel, Santiago, Chile' },
  correo: 'buenovaldivia@gmail.com',
  whatsapp: {
    // Teléfono de la oficina; se asume que es también su WhatsApp.
    numero: '+56 9 9979 4109',
    mensajeGeneral: 'Hola, vi su portafolio y me gustaría conversar sobre un proyecto.',
    mensajeObra: (nombre: string) => `Hola, vi el proyecto ${nombre} en su portafolio y me gustaría conversar.`,
  },
  // Una red sin dirección (cadena vacía) no se muestra.
  redes: [
    { nombre: 'Instagram', url: 'https://instagram.com/' },
    { nombre: 'Facebook', url: 'https://facebook.com/' },
  ],
};
