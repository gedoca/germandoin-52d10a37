import Layout from "@/components/Layout";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Compass, ArrowLeft, Quote, MessageCircle, Flower2, Brain, Sunrise, Moon, CalendarDays, MapPin, Users, Sparkles, Wallet } from "lucide-react";
import Aviso from "@/components/Aviso";
import NextEditionSection from "@/components/NextEditionSection";
import viajeHero from "@/assets/viaje-sanador-hero.jpg";
import viajeFuego from "@/assets/viaje-sanador-fuego.jpg";
import viajeNoche from "@/assets/viaje-sanador-noche.jpg";
import viajeCirculo from "@/assets/viaje-sanador-circulo.jpg";
import viajeAmbiente from "@/assets/viaje-sanador-ambiente.jpg";
import retiroCojines from "@/assets/retiro-cojines-ambiente.jpg";

const WHATSAPP_URL = "https://wa.me/5491162720879";

/** Edición en curso. La ubicación exacta no se publica: se comparte en privado con quienes se inscriben. */
const EDICION = {
  titulo: "Enero 2027 · Argentina",
  fechas: "Sábado 9 y domingo 10 de enero de 2027",
  fechasDetalle: "Una noche, de sábado a domingo",
  zona: "Provincia de Buenos Aires",
  zonaDetalle: "La ubicación exacta se comparte con quienes confirman su lugar",
  cupo: "Grupo reducido de hasta 10 personas",
  incluye: [
    "Una sesión individual de preparación antes del retiro",
    "El retiro completo, con alojamiento y comidas",
    "El desayuno y la dinámica de integración del domingo",
  ],
  /** Si queda vacío, la página invita a consultar el valor por WhatsApp. */
  precio: "",
  whatsappTexto: "Hola Germán, quiero recibir información sobre el Viaje Sanador de enero 2027.",
};

const WHATSAPP_EDICION_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(EDICION.whatsappTexto)}`;

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Sesiones de Preparación",
    description: "Antes del retiro realizamos al menos 1 sesión individual de preparación para conocernos, conversar sobre la propuesta e indagar en tu intención, experiencia previa y cultivo de tus recursos de cara al viaje. En este encuentro también conversamos sobre tu momento vital y tu historia, para ver juntos si la propuesta es adecuada para vos en este momento.",
  },
  {
    icon: Brain,
    number: "02",
    title: "Trabajo Grupal de Autoconocimiento",
    description: "Trabajaremos con un encuadre de cuidado en la búsqueda de la intención a partir de nuestras historias personales, cultivando la presencia, ensayando la toma de conciencia y promoviendo un encuentro responsable y transformador.",
  },
  {
    icon: Flower2,
    number: "03",
    title: "Exploración Psicocorporal",
    description: "Desde el movimiento expresivo y dinámicas de trabajo corporal, ensayamos el encuentro con lo auténtico dándole espacio al cuerpo para que se manifieste, inspirados en décadas de maestros del trabajo corporal.",
  },
  {
    icon: Moon,
    number: "04",
    title: "Experiencia de Presencia y Música",
    description: "Durante la noche del sábado nos adentramos en un espacio de quietud, música en vivo y escucha interior. Un tiempo para habitar la presencia, con acompañamiento cercano y cuidado durante todo el proceso, honrando cada recorrido como único.",
  },
  {
    icon: Sunrise,
    number: "05",
    title: "Desayuno de Integración",
    description: "Compartimos un desayuno donde recuperamos la esencia de la experiencia. A partir de dinámicas de movimiento, realizamos una integración somática que tiende puentes entre el viaje sanador y la vida cotidiana.",
  },
];

const testimonials = [
  {
    text: "La intervención y acompañamiento de ustedes fue fundamental para la experiencia, me hicieron sentir todo el tiempo acompañada, guiada, contenida y segura. El saber que estaban ahí cuidándonos me daba una paz increíble.",
  },
  {
    text: "Creo que fue posible gracias al amor, el cuidado, la experiencia, el tacto y la profesionalidad que supieron brindar. El respeto por el proceso, por el individuo, realmente hace la diferencia. Impecable manejo de tiempos grupales.",
  },
];

const ViajeSanador = () => {
  return (
    <Layout>
      {/* Hero with background image */}
      <section className="relative pt-28 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={viajeHero} alt="Viaje Sanador" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/65" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 lg:px-16">
          <FadeIn>
            <Link to="/retiros" className="inline-flex items-center gap-2 font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Volver a Retiros
            </Link>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex items-center gap-4 mb-4">
              <Compass className="w-6 h-6 text-accent" strokeWidth={1.5} />
              <span className="font-body text-sm tracking-widest uppercase text-primary-foreground/70">
                Retiro vivencial
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-primary-foreground mb-2">
              Viaje <span className="italic text-accent">Sanador</span>
            </h1>
            <p className="font-display text-lg sm:text-xl text-primary-foreground/80 mb-8">
              Retiro de autoconocimiento, presencia y trabajo personal profundo
            </p>
            <p className="font-body text-base lg:text-lg text-primary-foreground/70 max-w-3xl leading-relaxed">
              Un retiro vivencial donde nos sumergimos en una experiencia de trabajo personal profundo.
              En un contexto grupal de buscadores de conciencia y bienestar, proponemos actividades
              de introspección inspiradas en la gestalt, el mindfulness y el movimiento psicocorporal,
              con la intención de profundizar en quiénes somos y profundizar en el autoconocimiento y la integración.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Próxima edición: enero 2027 */}
      <section id="enero-2027" className="py-16 lg:py-20 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Próxima edición</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-10">
              {EDICION.titulo.split(" · ")[0]} <span className="italic text-accent">· {EDICION.titulo.split(" · ")[1]}</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="p-6 border border-border rounded-sm bg-background">
                <CalendarDays className="w-5 h-5 text-accent mb-3" strokeWidth={1.5} />
                <p className="font-display text-lg text-foreground mb-1">{EDICION.fechas}</p>
                <p className="font-body text-sm text-muted-foreground">{EDICION.fechasDetalle}</p>
              </div>
              <div className="p-6 border border-border rounded-sm bg-background">
                <MapPin className="w-5 h-5 text-accent mb-3" strokeWidth={1.5} />
                <p className="font-display text-lg text-foreground mb-1">{EDICION.zona}</p>
                <p className="font-body text-sm text-muted-foreground">{EDICION.zonaDetalle}</p>
              </div>
              <div className="p-6 border border-border rounded-sm bg-background">
                <Users className="w-5 h-5 text-accent mb-3" strokeWidth={1.5} />
                <p className="font-display text-lg text-foreground mb-1">{EDICION.cupo}</p>
                <p className="font-body text-sm text-muted-foreground">Para cuidar la intimidad y el acompañamiento de cada persona</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="p-6 border border-border rounded-sm bg-background">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-5 h-5 text-accent" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-foreground">Incluye</h3>
                </div>
                <ul className="space-y-2">
                  {EDICION.incluye.map((item) => (
                    <li key={item} className="font-body text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-accent">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 border border-border rounded-sm bg-background">
                <div className="flex items-center gap-3 mb-4">
                  <Wallet className="w-5 h-5 text-accent" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-foreground">Valor e inscripción</h3>
                </div>
                {EDICION.precio ? (
                  <p className="font-display text-2xl text-foreground mb-3">{EDICION.precio}</p>
                ) : null}
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {EDICION.precio
                    ? "Para reservar tu lugar, escribinos. Antes de confirmar coordinamos una entrevista para conocernos."
                    : "Escribinos para conocer el valor y las formas de pago. Antes de confirmar tu lugar coordinamos una entrevista para conocernos."}
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-center">
              <a
                href={WHATSAPP_EDICION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Quiero más información
              </a>
              <Aviso className="mt-8" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Galería fotográfica */}
      <section className="py-12 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="aspect-square overflow-hidden rounded-sm col-span-2 row-span-2">
                <img src={viajeFuego} alt="Fogón del retiro" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img src={viajeNoche} alt="Noche en el retiro" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img src={viajeCirculo} alt="Círculo grupal" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img src={viajeAmbiente} alt="Ambiente del retiro" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img src={retiroCojines} alt="Espacio de trabajo" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Propuesta */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Propuesta</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  El Viaje Sanador toma como inspiración la obra de Claudio Naranjo y su mirada sobre la consciencia como camino de autoconocimiento.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Tomamos el hilo conductor del viaje del héroe, el encuentro con los propios demonios y sombras,
                  el descenso a las oscuridades de la historia personal, pero también el registro de recursos
                  luminosos, de herramientas de nuestra biografía y la conexión con la vida para lograr la
                  integración.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Metodología */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Metodología</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-12">
              El camino del <span className="italic text-accent">viaje</span>
            </h2>
          </FadeIn>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={0.08 * i}>
                <div className="flex gap-6 p-6 border border-border rounded-sm bg-background hover:border-accent/40 transition-colors">
                  <div className="shrink-0 flex flex-col items-center">
                    <span className="font-body text-xs text-accent font-semibold mb-2">{step.number}</span>
                    <step.icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground mb-2">{step.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Facilitación */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Facilitación</span>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 border border-border rounded-sm bg-card">
                <h3 className="font-display text-2xl text-foreground mb-3">Germán Doin</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Educador, comunicador y acompañante en procesos de autoconocimiento. Cofundador y mentor
                  en Arka – Escuela de Formación Transpersonal. Con más de 15 años de experiencia coordinando
                  grupos en el ámbito educativo, artístico y de acompañamiento. Formado en Gestalt y enfoques integrativos.
                </p>
              </div>
              <div className="p-8 border border-border rounded-sm bg-card">
                <h3 className="font-display text-2xl text-foreground mb-3">
                  <a href="https://www.allegramusica.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    Cintia Alegre
                  </a>
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Música, cantautora y facilitadora en exploración vocal. Formada en Psicología Social y especializada en
                  exploración de la voz como herramienta de autoconocimiento y transformación. Ha acompañado
                  grupos por más de 10 años en espacios de música, canto y procesos expresivos.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Testimonios</span>
              <div className="h-px w-12 bg-accent" />
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="p-8 border border-border rounded-sm bg-background">
                  <Quote className="w-6 h-6 text-accent/40 mb-4" strokeWidth={1} />
                  <p className="font-body text-sm text-muted-foreground leading-relaxed italic mb-4">
                    "{t.text}"
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Próxima edición */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Próximas ediciones</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <NextEditionSection slug="viaje-sanador" />
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
};

export default ViajeSanador;
