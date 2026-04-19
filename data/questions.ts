import { Question } from '@/types/test';

export const questions: Question[] = [
  // SECCIÓN 1: FAMILIA
  {
    id: 'p1',
    section: 'familia',
    text: '¿Cuál describe mejor tu situación actual?',
    options: [
      { text: 'Embarazada', value: 'embarazada', score: {} },
      { text: 'Lactancia actual', value: 'lactancia', score: {} },
      { text: 'Bebé 0-12 meses', value: 'bebe_0_12', score: {} },
      { text: 'Niño/a 1-3 años', value: 'nino_1_3', score: {} },
      { text: 'Niño/a 3-6 años', value: 'nino_3_6', score: {} },
      { text: 'Niño/a 6+ años', value: 'nino_6_plus', score: {} },
      { text: 'Planeando embarazo', value: 'planeando', score: {} },
      { text: 'Sin hijos', value: 'sin_hijos', score: {} },
    ],
  },
  {
    id: 'p2',
    section: 'familia',
    text: '¿Tu hijo/a tiene alguna de estas condiciones? (marca las que correspondan)',
    multiSelect: true,
    options: [
      { text: 'Alergias alimentarias', value: 'alergias', score: {} },
      { text: 'Dermatitis atópica / eccema', value: 'dermatitis', score: {} },
      { text: 'Asma o problemas respiratorios', value: 'asma', score: {} },
      { text: 'Intolerancias alimentarias', value: 'intolerancias', score: {} },
      { text: 'Ninguna de las anteriores', value: 'ninguna', score: {} },
    ],
  },
  {
    id: 'p3',
    section: 'familia',
    text: '¿Has notado alguna de estas señales? (marca las que correspondan)',
    multiSelect: true,
    options: [
      { text: 'Dificultad para concentrarse', value: 'concentracion', score: {} },
      { text: 'Hiperactividad o inquietud excesiva', value: 'hiperactividad', score: {} },
      { text: 'Problemas de sueño frecuentes', value: 'sueno', score: {} },
      { text: 'Cambios de humor intensos', value: 'humor', score: {} },
      { text: 'Ninguna de las anteriores', value: 'ninguna', score: {} },
    ],
  },

  // SECCIÓN 2: COCINA
  {
    id: 'p4',
    section: 'cocina',
    text: '¿Con qué frecuencia calientas comida en recipientes de plástico? (micro, horno, baño maría)',
    options: [
      { text: 'Diariamente (5-7 veces/semana)', value: 'diariamente', score: { cocina: 5 } },
      { text: 'Frecuentemente (3-4 veces/semana)', value: 'frecuentemente', score: { cocina: 3 } },
      { text: 'Ocasionalmente (1-2 veces/semana)', value: 'ocasionalmente', score: { cocina: 1 } },
      { text: 'Rara vez o nunca', value: 'nunca', score: { cocina: 0 } },
    ],
  },
  {
    id: 'p5',
    section: 'cocina',
    text: 'Si tienes bebés: ¿Cómo calientas biberones o potitos?',
    options: [
      { text: 'Microondas en biberón plástico', value: 'micro_plastico', score: { cocina: 5 } },
      { text: 'Baño maría en biberón plástico', value: 'banomaria_plastico', score: { cocina: 4 } },
      { text: 'Calienta-biberones eléctrico', value: 'calentador', score: { cocina: 2 } },
      { text: 'Biberones de vidrio o no aplica', value: 'vidrio_na', score: { cocina: 0 } },
      { text: 'No tengo bebés', value: 'no_bebes', score: { cocina: 0 } },
    ],
  },
  {
    id: 'p6',
    section: 'cocina',
    text: '¿Qué tipo de envases usas para almacenar comida en la nevera?',
    options: [
      { text: 'Principalmente plástico', value: 'principalmente_plastico', score: { cocina: 4 } },
      { text: 'Mezcla de plástico y vidrio', value: 'mezcla', score: { cocina: 2 } },
      { text: 'Principalmente vidrio o acero', value: 'principalmente_vidrio', score: { cocina: 0 } },
      { text: 'Comida en sus envases originales', value: 'originales', score: { cocina: 3 } },
    ],
  },
  {
    id: 'p7',
    section: 'cocina',
    text: '¿Guardas comida grasa (aceite, salsas, restos con aceite) en plástico?',
    options: [
      { text: 'Sí, habitualmente', value: 'si_habitualmente', score: { cocina: 4 } },
      { text: 'A veces', value: 'a_veces', score: { cocina: 2 } },
      { text: 'Rara vez', value: 'rara_vez', score: { cocina: 1 } },
      { text: 'No, uso vidrio para comida grasa', value: 'no_vidrio', score: { cocina: 0 } },
    ],
  },
  {
    id: 'p8',
    section: 'cocina',
    text: '¿En qué estado están tus recipientes de plástico actuales?',
    options: [
      { text: 'Nuevos o en buen estado', value: 'nuevos', score: { cocina: 1 } },
      { text: 'Algunos rayados o blanquecinos', value: 'algunos_rayados', score: { cocina: 3 } },
      { text: 'Mayoría viejos/rayados/deformados', value: 'mayoria_viejos', score: { cocina: 5 } },
      { text: 'No uso plástico', value: 'no_uso', score: { cocina: 0 } },
    ],
  },
  {
    id: 'p9',
    section: 'cocina',
    text: '¿Qué sartenes y ollas usas habitualmente?',
    options: [
      { text: 'Antiadherentes en buen estado', value: 'antiadherentes_bueno', score: { cocina: 2 } },
      { text: 'Antiadherentes rayadas o deterioradas', value: 'antiadherentes_rayadas', score: { cocina: 5 } },
      { text: 'Acero inoxidable, hierro fundido, cerámica', value: 'seguras', score: { cocina: 0 } },
      { text: 'Mezcla de varios tipos', value: 'mezcla', score: { cocina: 2 } },
    ],
  },

  // SECCIÓN 3: COSMÉTICA
  {
    id: 'p10',
    section: 'cosmetica',
    text: 'Cuando compras productos de cosmética para tu bebé/niño, ¿revisas la lista de ingredientes (INCI)?',
    options: [
      { text: 'Siempre leo los ingredientes', value: 'siempre', score: { cosmetica: 0 } },
      { text: 'A veces', value: 'a_veces', score: { cosmetica: 2 } },
      { text: 'Rara vez', value: 'rara_vez', score: { cosmetica: 4 } },
      { text: 'Nunca / No sé qué buscar', value: 'nunca', score: { cosmetica: 5 } },
    ],
  },
  {
    id: 'p11',
    section: 'cosmetica',
    text: '¿Cuántos productos de higiene/cosmética usas en tu bebé/niño diariamente?',
    options: [
      { text: '1-3 productos (básico: jabón, crema ocasional)', value: '1_3', score: { cosmetica: 1 } },
      { text: '4-6 productos', value: '4_6', score: { cosmetica: 3 } },
      { text: '7-10 productos', value: '7_10', score: { cosmetica: 5 } },
      { text: 'Más de 10 productos', value: 'mas_10', score: { cosmetica: 6 } },
    ],
  },
  {
    id: 'p12',
    section: 'cosmetica',
    text: '¿Tus productos infantiles contienen fragancia?',
    options: [
      { text: 'Sí, la mayoría tienen fragancia', value: 'si_mayoria', score: { cosmetica: 5 } },
      { text: 'Algunos sí, otros no', value: 'algunos', score: { cosmetica: 3 } },
      { text: 'Busco específicamente sin fragancia', value: 'sin_fragancia', score: { cosmetica: 0 } },
      { text: 'No lo sé / No reviso', value: 'no_se', score: { cosmetica: 4 } },
    ],
  },
  {
    id: 'p13',
    section: 'cosmetica',
    text: '¿Qué tipo de protector solar usas para tu hijo/a?',
    options: [
      { text: 'Filtros químicos (tradicional)', value: 'quimicos', score: { cosmetica: 4 } },
      { text: 'Filtros minerales (óxido de zinc/titanio)', value: 'minerales', score: { cosmetica: 0 } },
      { text: 'Mezcla de ambos', value: 'mezcla', score: { cosmetica: 2 } },
      { text: 'No uso / No sé qué tipo uso', value: 'no_se', score: { cosmetica: 3 } },
    ],
  },
  {
    id: 'p14',
    section: 'cosmetica',
    text: '¿Usas ambientadores en casa? (enchufables, sprays, velas aromáticas)',
    options: [
      { text: 'Sí, uso ambientadores frecuentemente', value: 'si_frecuentemente', score: { cosmetica: 5 } },
      { text: 'Ocasionalmente', value: 'ocasionalmente', score: { cosmetica: 2 } },
      { text: 'Solo aceites esenciales puros', value: 'aceites_puros', score: { cosmetica: 0 } },
      { text: 'No uso ambientadores', value: 'no_uso', score: { cosmetica: 0 } },
    ],
  },

  // SECCIÓN 4: AGUA Y ENTORNO
  {
    id: 'p15',
    section: 'agua',
    text: '¿Qué bebes principalmente durante el día?',
    options: [
      { text: 'Agua embotellada en plástico', value: 'embotellada_plastico', score: { agua: 4 } },
      { text: 'Agua del grifo en botella de plástico reutilizable', value: 'grifo_plastico_reutil', score: { agua: 3 } },
      { text: 'Agua del grifo en botella de acero/vidrio', value: 'grifo_acero_vidrio', score: { agua: 0 } },
      { text: 'Agua del grifo directamente', value: 'grifo_directo', score: { agua: 0 } },
    ],
  },
  {
    id: 'p16',
    section: 'agua',
    text: 'Si usas botellas de plástico: ¿Las dejas expuestas al sol o calor? (coche, terraza, etc.)',
    options: [
      { text: 'Sí, frecuentemente', value: 'si_frecuentemente', score: { agua: 5 } },
      { text: 'A veces', value: 'a_veces', score: { agua: 3 } },
      { text: 'Rara vez', value: 'rara_vez', score: { agua: 1 } },
      { text: 'No uso botellas plástico', value: 'no_uso', score: { agua: 0 } },
    ],
  },
  {
    id: 'p17',
    section: 'agua',
    text: '¿Lavas la ropa nueva de tu bebé/niño antes de usarla por primera vez?',
    options: [
      { text: 'Siempre', value: 'siempre', score: { entorno: 0 } },
      { text: 'Casi siempre', value: 'casi_siempre', score: { entorno: 1 } },
      { text: 'A veces', value: 'a_veces', score: { entorno: 3 } },
      { text: 'Rara vez o nunca', value: 'rara_nunca', score: { entorno: 5 } },
    ],
  },
  {
    id: 'p18',
    section: 'agua',
    text: '¿Con qué frecuencia os laváis las manos en casa? (al llegar, antes de comer)',
    options: [
      { text: 'Siempre / Es un ritual establecido', value: 'siempre', score: { entorno: 0 } },
      { text: 'Frecuentemente', value: 'frecuentemente', score: { entorno: 1 } },
      { text: 'A veces', value: 'a_veces', score: { entorno: 3 } },
      { text: 'Rara vez', value: 'rara_vez', score: { entorno: 5 } },
    ],
  },
];

export const microFeedbacks = {
  familia: {
    title: 'Perfecto',
    message: 'Ahora analicemos tu hogar. El 85% de la exposición ocurre en 4 áreas específicas.',
  },
  cocina: {
    title: 'La cocina es clave',
    message: 'Aquí ocurre el 70% de la exposición. Vamos con cosmética.',
  },
  cosmetica: {
    title: 'Bien hecho',
    message: 'Los cosméticos infantiles son críticos. Última sección: agua y entorno.',
  },
};
