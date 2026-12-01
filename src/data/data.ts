import pomodoroImg from "../../public/imagen/pomodoroImg.webp";
import weatherImg from "../../public/imagen/weatherImg.webp";
import ageCalculateImg from "../../public/imagen/ageCalculateImg.webp";
import ecommerceImg from "../../public/imagen/ecommerceImg.webp";
import shearchMovie from "../../public/imagen/shearchMovie.webp";
import animeAphi from "../../public/imagen/animeAphi.webp";
import imagenWeb from "../../public/imagen/imagenweb.webp";
import cargaTermica from "../../public/imagen/cargatermica.webp";
import hanDogImg from "../../public/imagen/hanDogImg.png";

export const proyectos = [
  {
    titulo: "Pomodoro Timer",
    descripcion:
      "Aplicación de técnica Pomodoro para mejorar la productividad y gestión del tiempo.",
    tecnologias: ["React", "Tailwind", "TypeScript"],
    imagen: pomodoroImg,
    github: "https://github.com/RoberDev96/pomodoro",
    demo: "https://roberdev96.github.io/Pomodoro/",
    features: ["Timer interactivo"],
  },
  {
    titulo: "Weather-app",
    descripcion: `Una aplicación del clima moderna e interactiva. Utilizando Weather API. Permite a los usuarios buscar el clima actual de cualquier ciudad del mundo.`,
    tecnologias: ["React", "Tailwind", "TypeScript", "API REST"],
    imagen: weatherImg,
    github: "https://github.com/RoberDev96/Weather-app",
    demo: "https://roberdev96.github.io/Weather-app/",
    features: [
      "Clima en tiempo real",
      "Búsqueda por ciudad",
      "Iconos dinámicos según el clima",
    ],
  },
 {
  titulo: "Han Dog",
  descripcion: `App web para vender Corn Dogs con retiro en local, carrito, checkout y panel administrativo para gestionar pedidos y tienda.`,
  tecnologias: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Supabase",
    "React Hook Form",
    "Zod",
    "Vitest",
    "Playwright",
  ],
  imagen: hanDogImg,
  github: "https://github.com/RoberDev96/Han-Dog",
  demo: "https://han-dog.vercel.app",
  features: [
    "Configurador de Corn Dogs por base, rebozado y salsas",
    "Carrito persistente con edición de cantidades y notas",
    "Checkout para pedidos de retiro con método de pago configurable",
    "Panel administrativo con pedidos en tiempo real",
    "Gestión de productos, categorías, usuarios, ajustes y reportes",
  ],
},
  {
    titulo: "E-Commerce",
    descripcion:
      "Plataforma de comercio electrónico con catálogo de productos, carrito de compras y sistema de filtros. Interfaz responsive y experiencia de usuario optimizada.",
    tecnologias: ["HTML", "CSS", "JavaScript", "React"],
    imagen: ecommerceImg,
    github: "https://github.com/RoberDev96/E-Commerce",
    demo: "https://e-commerce-xi-tawny-82.vercel.app/",
    features: [
      "Catálogo de productos dinámico",
      "Carrito de compras interactivo",
    ],
  },
  {
    titulo: "Movie Search App",
    descripcion:
      "Buscador de películas que consume la API de OMDB. Permite buscar por título, ver detalles completos, paginación en URL y explorar películas populares.",
    tecnologias: ["React", "TypeScript", "TanStack Query", "React Router"],
    imagen: shearchMovie,
    github: "https://github.com/RoberDev96/imdbMovies",
    demo: "https://imdb-movies-teal.vercel.app/",
    features: [
      "Búsqueda en tiempo real por título",
      "Paginación con URL como fuente de la verdad",
      "Detalles completos de película",
      "Pósters reales desde OMDB",
    ],
  },
  {
    titulo: "AnimePahe Stream",
    descripcion:
      "Plataforma de búsqueda y descarga de animes que consume API propia desplegada en Vercel con scraping de Animepahe.",
    tecnologias: [
      "React",
      "TypeScript",
      "TanStack Query",
      "React Router",
      "Vite",
      "TailwindCSS",
    ],
    imagen: animeAphi,
    github: "https://github.com/RoberDev96/Animepahe-frontend",
    demo: "https://animepahe-frontend.vercel.app",
    features: [
      "Búsqueda por título con URL como fuente de verdad",
      "Lista de episodios ordenados ascendente (1 a N)",
      "Enlaces de descarga directa por episodio",
      "Información detallada: sinopsis, puntuación, tipo, año",
      "Diseño responsivo con TailwindCSS",
      "Backend propio con scraping vía Playwright desplegado en Vercel",
    ],
  },
  {
    titulo: "Galería de Imágenes - Filtros y Edición",
    descripcion:
      "Aplicación web para buscar, explorar y editar imágenes usando la API de Unsplash.",
    tecnologias: [
      "React",
      "TypeScript",
      "TanStack Query",
      "React Router v7",
      "Vite",
      "Tailwind CSS",
    ],
    imagen: imagenWeb,
    github: "https://github.com/RoberDev96/Galeria_de_Imagenes",
    demo: "https://galeria-de-imagenes-eight.vercel.app",
    features: [
      "Búsqueda de imágenes por tema usando la API de Unsplash",
      "Paginación dinámica para navegar entre resultados",
      "Visualización de imágenes en alta resolución",
      "Editor de imágenes con filtros, recorte, texto y dibujo",
      "Descarga de imágenes originales o editadas",
      "Diseño responsive adaptable a todos los dispositivos",
    ],
  },
  {
    titulo: "Calculo de Carga Termica",
    descripcion:
      "Aplicación web para calcular la carga termica que tiene un local, automatizando los calculos para el diseño de sistemas HVAC",
    tecnologias: [
      "React",
      "TypeScript",
      "React Hook Form + Zod",
      "Tailwind CSS",
      "Recharts",
    ],
    imagen: cargaTermica,
    github: "https://github.com/RoberDev96/Carga-Termica",
    demo: "https://carga-termica.vercel.app/",
    features: [
      "Cálculo de carga térmica de refrigeración y calefacción por el método RTS (ASHRAE)",
      "Transmisión por muros y ventanas con cálculo de coeficiente U según materiales",
      "Ganancia solar por orientación (N, S, E, O) con factores de sombreado verano/invierno",
      "Base de datos climática con más de 40 ciudades cubanas y españolas",
    ],
  },
];