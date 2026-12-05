export const navItems = [
  { name: "Servicios", link: "#about" },
  { name: "Proyectos", link: "#projects" },
  { name: "Contacto", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "Diseño centrado en tus usuarios: investigación, flujos y prototipos antes de cada pantalla",
    description: "",
    className:
      "lg:col-span-4 md:col-span-6 md:row-span-4 lg:row-span-3 lg:min-h-[50vh]", // Ocupa más ancho y ajusta la altura
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Trabajo 100% remoto con marcas de LATAM y EE. UU.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 lg:row-span-2", // Ajuste en altura en pantallas grandes
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Mis herramientas de diseño",
    description: "Pixel perfect",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 lg:row-span-1", // Similar al anterior para balancear
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Design systems: componentes y guías de estilo listos para escalar",
    description: "",
    className: "lg:col-span-3 md:col-span-3 md:row-span-1 lg:row-span-2", // Consistencia en tamaño
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Rediseño apps y sitios para que sean más fáciles de usar y conviertan más",
    description: "¿Qué hago?",
    className: "lg:col-span-3 md:col-span-3 md:row-span-2 lg:row-span-2", // Se mantiene el span para no romper la fila
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "¿Listo para diseñar tu producto?",
    description: "",
    className: "lg:col-span-6 md:col-span-3 md:row-span-1 lg:row-span-2", // Acomoda en pantallas grandes para llenar el ancho
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Caso de estudio 01",
    des: "Espacio para tu primer caso: el reto, tu proceso y el resultado.",
    img: "/case1.svg",
    iconLists: ["/figma.svg"],
    link: "#contact",
  },
  {
    id: 2,
    title: "Caso de estudio 02",
    des: "Espacio para un dashboard o producto SaaS.",
    img: "/case2.svg",
    iconLists: ["/figma.svg"],
    link: "#contact",
  },
  {
    id: 3,
    title: "Caso de estudio 03",
    des: "Espacio para una app móvil: flujos y pantallas clave.",
    img: "/case3.svg",
    iconLists: ["/figma.svg"],
    link: "#contact",
  },
  {
    id: 4,
    title: "Caso de estudio 04",
    des: "Espacio para una landing o sitio web.",
    img: "/case4.svg",
    iconLists: ["/figma.svg"],
    link: "#contact",
  },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Diseño UI de apps y web",
    desc: "Interfaces limpias y consistentes para móvil y escritorio, listas para desarrollo.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Investigación UX y prototipos",
    desc: "Entrevistas, mapas de flujo y prototipos navegables para validar antes de construir.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Design systems",
    desc: "Componentes, tokens y guías de estilo para que tu producto crezca sin perder coherencia.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Handoff a desarrollo",
    desc: "Archivos de Figma ordenados, specs y acompañamiento al equipo de desarrollo.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia: { id: number; img: string; link: string }[] = [];
