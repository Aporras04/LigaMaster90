/* ==========================================================================
   NOTICIAS Y CONVOCATORIAS
   Para publicar una noticia nueva, copie un bloque { ... }, péguelo ARRIBA de
   todo (la más reciente primero) y cambie sus datos. Guarde y suba el archivo.

   id:      una palabra corta sin espacios ni tildes, distinta para cada noticia
            (por ejemplo 'partido-cuenca-2027'). Sirve para enlazar la campaña.
   fecha:   año-mes-día de publicación, por ejemplo '2026-12-01'
   tipo:    'partido'  -> cuando el equipo va a jugar en algún lado
            'campana'  -> cuando se busca colaboración para una donación
            'aviso'    -> cualquier otro comunicado
   evento:  (opcional) fecha y lugar del partido o la entrega, como texto
   foto:    la foto, subida a la carpeta img/noticias/ (ancho recomendado 1200 px)
   titulo, texto: en español (es) y en inglés (en)
   ejemplo: true solo en los bloques de muestra. BORRE los bloques de muestra
            antes de publicar el sitio.

   Las noticias de tipo 'campana' muestran el botón "Aportar a esta campaña",
   que abre el formulario de Apóyanos con la campaña ya elegida.
   ========================================================================== */
window.NOTICIAS = [
  {
    ejemplo: true,
    id: 'campana-navidad',
    fecha: '2026-12-01',
    tipo: 'campana',
    evento: { es: 'Recolección hasta el 20 de diciembre', en: 'Collection until 20 December' },
    foto: 'img/noticias/ejemplo-1.jpg',
    titulo: { es: 'Campaña de Navidad: juguetes y víveres', en: 'Christmas drive: toys and food' },
    texto: { es: 'Bloque de muestra: explique qué se necesita, para quién y hasta cuándo se recibe la ayuda.', en: 'Sample entry: explain what is needed, for whom and until when help is collected.' }
  },
  {
    ejemplo: true,
    id: 'partido-exhibicion',
    fecha: '2026-11-10',
    tipo: 'partido',
    evento: { es: 'Sábado, 9:00, Quito', en: 'Saturday, 9:00, Quito' },
    foto: 'img/noticias/ejemplo-2.jpg',
    titulo: { es: 'Partido de exhibición de los ex jugadores', en: 'Exhibition match of the former players' },
    texto: { es: 'Bloque de muestra: indique contra quién se juega, dónde, a qué hora y si la entrada es una donación.', en: 'Sample entry: say who the team plays, where, at what time and whether entry is a donation.' }
  },
  {
    ejemplo: true,
    id: 'aviso-asamblea',
    fecha: '2026-10-02',
    tipo: 'aviso',
    foto: 'img/noticias/ejemplo-3.jpg',
    titulo: { es: 'Informe de ayudas del año', en: 'Report of the year\'s aid' },
    texto: { es: 'Bloque de muestra: use este tipo para comunicados, informes o avisos a los socios.', en: 'Sample entry: use this type for statements, reports or notices to members.' }
  }
];
