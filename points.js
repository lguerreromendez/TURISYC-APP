const points = [
  {
    name: 'Castillo de Lorca',
    coords: [37.6765, -1.6993],
    info: 'Castillo medieval con vistas impresionantes. El Castillo de Lorca (Murcia, España) es una fortaleza de origen medieval construida entre los siglos IX y XV. Comprende una serie de estructuras defensivas que, durante la Edad Media, convirtieron a la ciudad y a su fortaleza en un punto inexpugnable del sureste peninsular. El castillo de Lorca fue un bastión clave en las contiendas entre cristianos y musulmanes en la frontera de Granada. Se encuentra catalogado como Bien de Interés Cultural (BIC) y es uno de los conjuntos monumentales más importantes de la Región de Murcia.',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/db/cf/40/vista-del-castillo-de.jpg?w=1200&h=-1&s=1',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Castillo+de+Lorca'
  },
  {
    name: 'Iglesia de San Patricio',
    coords: [37.6768, -1.7009],
    info: 'Iglesia barroca del siglo XVIII.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Iglesia_de_San_Patricio_Lorca.JPG',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Iglesia+de+San+Patricio+Lorca'
  },
  {
    name: 'Plaza de España',
    coords: [37.6755, -1.7015],
    info: 'Plaza principal con restaurantes y cafés.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Plaza_de_Espa%C3%B1a_Lorca.JPG',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Plaza+de+España+Lorca'
  },
  {
    name: 'Museo Arqueológico de Lorca',
    coords: [37.6772, -1.6988],
    info: 'Museo con hallazgos arqueológicos de la región.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Museo_Arqueol%C3%B3gico_de_Lorca.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Museo+Arqueológico+de+Lorca'
  },
  {
    name: 'Parque Alfonso X El Sabio',
    coords: [37.6747, -1.7022],
    info: 'Parque urbano ideal para paseos y relax.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Parque_Alfonso_X_Lorca.JPG',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Parque+Alfonso+X+El+Sabio+Lorca'
  },

  // Ciudad 1: Madrid
  {
    name: 'Palacio Real de Madrid',
    coords: [40.4179, -3.7143],
    info: 'Residencia oficial de los reyes de España, con impresionantes salones y jardines.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Palacio_Real_de_Madrid.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Palacio+Real+Madrid'
  },
  {
    name: 'Museo del Prado',
    coords: [40.4138, -3.6921],
    info: 'Uno de los museos más importantes del mundo, con obras de Velázquez, Goya y El Bosco.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Museo_del_Prado.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Museo+del+Prado+Madrid'
  },
  {
    name: 'Parque del Retiro',
    coords: [40.4153, -3.6844],
    info: 'Pulmón verde de Madrid con estanques, esculturas y el Palacio de Cristal.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Parque_del_Retiro.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Parque+del+Retiro+Madrid'
  },
  {
    name: 'Puerta del Sol',
    coords: [40.4169, -3.7033],
    info: 'Centro neurálgico de Madrid, famoso por el kilómetro cero y el reloj de fin de año.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Puerta_del_Sol_Madrid.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Puerta+del+Sol+Madrid'
  },
  {
    name: 'Templo de Debod',
    coords: [40.4240, -3.7170],
    info: 'Templo egipcio donado a España, con vistas espectaculares al atardecer.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Templo_de_Debod.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Templo+de+Debod+Madrid'
  },

  // Ciudad 2: Barcelona
  {
    name: 'Sagrada Familia',
    coords: [41.4036, 2.1744],
    info: 'Basílica modernista diseñada por Gaudí, aún en construcción.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Sagrada_Familia_Barcelona.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Sagrada+Familia+Barcelona'
  },
  {
    name: 'Parque Güell',
    coords: [41.4145, 2.1527],
    info: 'Parque colorido con esculturas y arquitectura de Gaudí.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Parque_G%C3%BCell_Barcelona.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Parque+Güell+Barcelona'
  },
  {
    name: 'Casa Batlló',
    coords: [41.3917, 2.1649],
    info: 'Obra maestra de Gaudí con fachada ondulante y colorida.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Casa_Batll%C3%B3_Barcelona.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Casa+Batlló+Barcelona'
  },
  {
    name: 'La Rambla',
    coords: [41.3809, 2.1730],
    info: 'Paseo emblemático lleno de vida, artistas y mercados.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/La_Rambla_Barcelona.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=La+Rambla+Barcelona'
  },
  {
    name: 'Montjuïc',
    coords: [41.3636, 2.1650],
    info: 'Colina con castillo, museos y vistas panorámicas de la ciudad.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Montju%C3%AFc_Barcelona.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Montjuïc+Barcelona'
  },
    {
    name: 'Museu Abelló',
    coords: [41.5401, 2.2103],
    info: 'Museo dedicado al artista Joan Abelló, con una colección diversa de arte moderno y clásico. La casa-museo también ofrece una mirada íntima a su vida y obra.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Museu_Abell%C3%B3_Mollet.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Museu+Abelló+Mollet+del+Vallès'
  },
  {
    name: 'Parc de Can Mulà',
    coords: [41.5409, 2.2117],
    info: 'Espacio verde en el centro de Mollet, ideal para pasear, relajarse y disfrutar de actividades culturales. También alberga la Biblioteca Can Mulà.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Parc_de_Can_Mul%C3%A0_Mollet.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Parc+de+Can+Mulà+Mollet+del+Vallès'
  },
  {
    name: 'Menhir de Mollet',
    coords: [41.5412, 2.2125],
    info: 'Monumento megalítico de más de 4.000 años de antigüedad, descubierto en el parque de Can Mulà. Es uno de los vestigios prehistóricos más importantes de la zona.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Menhir_de_Mollet.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Menhir+de+Mollet+del+Vallès'
  },
  {
    name: 'Església de Santa Maria de Gallecs',
    coords: [41.5455, 2.2030],
    info: 'Iglesia románica del siglo XII situada en el entorno natural de Gallecs. Es un lugar de gran valor histórico y espiritual, rodeado de campos y naturaleza.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Esgl%C3%A9sia_de_Santa_Maria_de_Gallecs.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Església+de+Santa+Maria+de+Gallecs+Mollet+del+Vallès'
  },
  {
    name: 'Plaça Major de Mollet',
    coords: [41.5395, 2.2110],
    info: 'Centro neurálgico de la ciudad, rodeado de comercios, terrazas y edificios emblemáticos. Es el punto de encuentro habitual para eventos y celebraciones locales.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Pla%C3%A7a_Major_Mollet.jpg',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Plaça+Major+Mollet+del+Vallès'
  },
    {
    name: 'Grupo BCN Vision',
    coords: [41.548833, 2.207549],
    info: 'Empresa especializada en sistemas de visión artificial para la industria. Ofrece soluciones de inspección, medición y control de calidad automatizado. Su sede central se encuentra en Mollet del Vallès, en el Edificio Mollet Nord.',
    image: 'https://bcnvision.es/wp-content/uploads/2021/06/bcnvision-logo.png',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Grupo+BCN+Vision+Mollet+del+Vallès'
  },

];

export default points;
