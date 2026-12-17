/* =========================================================
   NUESTRAS OBRAS
   ---------------------------------------------------------
   Aquí se agregan, quitan o editan las obras que aparecen en
   la sección "Nuestras obras". Cada obra es un bloque { ... }.

   Cómo agregar una obra con fotos:
   1. Cree una carpeta en img/obras/ con un nombre corto, sin
      espacios ni tildes. Ejemplo: img/obras/casa-paquera/
   2. Copie ahí las fotos (JPG o WEBP, idealmente 1600 px de
      ancho, horizontales). Ejemplo: 1.jpg, 2.jpg, 3.jpg
   3. Copie un bloque de abajo y llene los datos. En "fotos"
      ponga las rutas de las fotos; la primera es la portada.
   4. Borre la línea  ejemplo: true  para que no salga la
      etiqueta amarilla "Ejemplo".

   tipo debe ser uno de:  "vivienda", "remodelacion",
                          "comercial", "obra-civil"
   estado: "Terminada" o "En construcción"
   destacada: true  -> la obra sale en grande (use sólo una)
   Los datos que no sepa déjelos en "" y no se muestran.
   ========================================================= */

window.OBRAS = [
  {
    slug: "vivienda-dos-plantas",
    titulo: "Vivienda de dos plantas",
    tipo: "vivienda",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "Terminada",
    resumen: "Espacio para la descripción de la obra: qué se construyó, qué pidió el cliente y qué resolvimos en el camino.",
    fotos: [],
    destacada: true,
    ejemplo: true
  },
  {
    slug: "remodelacion-cocina",
    titulo: "Remodelación de cocina y terraza",
    tipo: "remodelacion",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "Terminada",
    resumen: "Espacio para la descripción de la obra.",
    fotos: [],
    ejemplo: true
  },
  {
    slug: "local-comercial",
    titulo: "Local comercial",
    tipo: "comercial",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "Terminada",
    resumen: "Espacio para la descripción de la obra.",
    fotos: [],
    ejemplo: true
  },
  {
    slug: "muro-retencion",
    titulo: "Muro de retención",
    tipo: "obra-civil",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "Terminada",
    resumen: "Espacio para la descripción de la obra.",
    fotos: [],
    ejemplo: true
  },
  {
    slug: "ampliacion-segunda-planta",
    titulo: "Ampliación a segunda planta",
    tipo: "remodelacion",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "En construcción",
    resumen: "Espacio para la descripción de la obra.",
    fotos: [],
    ejemplo: true
  },
  {
    slug: "bodega",
    titulo: "Bodega con estructura metálica",
    tipo: "comercial",
    ubicacion: "Por confirmar",
    anio: "",
    area: "",
    plazo: "",
    estado: "Terminada",
    resumen: "Espacio para la descripción de la obra.",
    fotos: [],
    ejemplo: true
  }
];
