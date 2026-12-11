import { Rocket, Compass, Sparkles, HeartHandshake, PartyPopper, Mic, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface AgendaEvent {
  type: "Retiro" | "Taller" | "Festival" | "Conferencia" | "Conferencia Taller" | "Taller Vivencial" | "Retiro Vivencial";
  name: string;
  icon: LucideIcon;
  location: string;
  date: string;
  dateDetail: string;
  link: string;
  highlighted: boolean;
  slug: "viaje-sanador" | "desaprender" | "vinculos-autenticos" | "fiesta-pedagogia" | "guadalajara" | "estado-de-mexico" | "san-miguel-de-allende" | "san-luis-potosi" | "barcelona" | "isoca" | "investigacion-vincular" | "ano-del-salto";
  /** true cuando link es una URL externa o WhatsApp (se abre en otra pestaña). */
  external?: boolean;
}

const WHATSAPP_URL = "https://wa.me/5491162720879";

/** Actividades confirmadas a futuro, ordenadas por fecha. Las ya realizadas quedan en pastEvents como archivo. */
export const upcomingEvents: AgendaEvent[] = [
  { type: "Retiro", name: "Viaje Sanador", icon: Compass, location: "Provincia de Buenos Aires, Argentina", date: "Enero 2027", dateDetail: "Sábado 9 y domingo 10 de enero de 2027 · cupo hasta 10 personas", link: "/viaje-sanador", highlighted: false, slug: "viaje-sanador" },
  { type: "Conferencia Taller", name: "Pedagogía del Vínculo", icon: Mic, location: "Isoca Festival", date: "Febrero 2027", dateDetail: "Febrero 2027 · fecha a confirmar", link: WHATSAPP_URL, external: true, highlighted: true, slug: "isoca" },
  { type: "Taller", name: "Grupo de Investigación Vincular", icon: Users, location: "Buenos Aires, Argentina", date: "Marzo 2027", dateDetail: "Marzo 2027", link: WHATSAPP_URL, external: true, highlighted: false, slug: "investigacion-vincular" },
  { type: "Festival", name: "Fiesta de la Pedagogía Viva", icon: PartyPopper, location: "Lugar por confirmar", date: "Julio 2027", dateDetail: "Julio 2027", link: WHATSAPP_URL, external: true, highlighted: false, slug: "fiesta-pedagogia" },
  { type: "Retiro", name: "El Año del Salto", icon: Rocket, location: "Lugar por confirmar", date: "Octubre 2027", dateDetail: "Octubre 2027", link: "https://www.saltovivo.com", external: true, highlighted: false, slug: "ano-del-salto" },
];

export const pastEvents: AgendaEvent[] = [
  {
    type: "Taller Vivencial",
    name: "El Camino del Vínculo",
    icon: HeartHandshake,
    location: "Institut Integratiu, Barcelona",
    date: "Julio - Agosto 2026",
    dateDetail: "Miércoles 29 de Julio, 05, 12 y 19 de Agosto · 7 a 9pm · 15€ por encuentro / 50€ por los 4",
    link: "/barcelona",
    highlighted: true,
    slug: "barcelona",
  },
  {
    type: "Conferencia",
    name: "Pedagogía del Vínculo",
    icon: Mic,
    location: "Francisco Zarco 274A, Col. Artesanos, GDL",
    date: "Abril 2025",
    dateDetail: "21 de Abril 7pm",
    link: "/guadalajara",
    highlighted: false,
    slug: "guadalajara",
  },
  {
    type: "Taller",
    name: "Eneagrama para Educadores",
    icon: Users,
    location: "Espacio Alas, Guadalajara",
    date: "Abril 2025",
    dateDetail: "18 de Abril",
    link: "/guadalajara",
    highlighted: false,
    slug: "guadalajara",
  },
  {
    type: "Retiro",
    name: "DesAprender",
    icon: Sparkles,
    location: "Guadalajara",
    date: "Abril 2026",
    dateDetail: "24 y 25 de Abril",
    link: "/guadalajara",
    highlighted: false,
    slug: "guadalajara",
  },
  {
    type: "Taller",
    name: "Eneagrama y Vínculos",
    icon: Users,
    location: "San Luis Potosí",
    date: "Mayo 2026",
    dateDetail: "Jueves 14 de Mayo · $1200",
    link: "/agenda",
    highlighted: false,
    slug: "san-luis-potosi",
  },
    {
    type: "Retiro",
    name: "Vínculos Auténticos",
    icon: Compass,
    location: "Tepoztlán, México",
    date: "Mayo 2025",
    dateDetail: "29 al 31 de Mayo",
    link: "/vinculos-autenticos",
    highlighted: false,
    slug: "vinculos-autenticos",
  },  
  {
    type: "Taller Vivencial",
    name: "DesAprender",
    icon: Sparkles,
    location: "Tepoztlán, México",
    date: "Junio 2026",
    dateDetail: "6 y 7 de Junio",
    link: "/desaprender",
    highlighted: false,
    slug: "desaprender",
  },
    {
    type: "Retiro Vivencial",
    name: "DesAprender",
    icon: Sparkles,
    location: "San Miguel de Allende, México",
    date: "Junio 2026",
    dateDetail: "12 al 14 de Junio",
    link: "/san-miguel-de-allende",
    highlighted: false,
    slug: "san-miguel-de-allende",
  },
    {
    type: "Retiro",
    name: "Viaje Sanador",
    icon: Compass,
    location: "Chiapas, México",
    date: "Junio 2025",
    dateDetail: "19 al 21 de Junio",
    link: "/viaje-sanador",
    highlighted: false,
    slug: "viaje-sanador",
  },
  {
    type: "Retiro",
    name: "Viaje Sanador",
    icon: Compass,
    location: "Estado de México",
    date: "Junio 2025",
    dateDetail: "26 al 28 de Junio",
    link: "/estado-de-mexico",
    highlighted: false,
    slug: "estado-de-mexico",
  },
  {
    type: "Festival",
    name: "Fiesta de la Pedagogía Viva",
    icon: PartyPopper,
    location: "Por confirmar",
    date: "Julio 2025",
    dateDetail: "3 al 5 de Julio",
    link: "/agenda",
    highlighted: true,
    slug: "fiesta-pedagogia",
  },
];

export function getNextEventsForSlug(slug: AgendaEvent["slug"]): AgendaEvent[] {
  return upcomingEvents.filter((e) => e.slug === slug);
}

export { WHATSAPP_URL };
