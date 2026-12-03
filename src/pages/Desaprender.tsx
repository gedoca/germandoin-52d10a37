import Layout from "@/components/Layout";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Users, Clock, MapPin, ArrowLeft, Quote, BookOpen, Eye, Lightbulb, Heart, Compass } from "lucide-react";
import NextEditionSection from "@/components/NextEditionSection";
import desaprenderHero from "@/assets/desaprender-hero.jpg";
import desaprenderGrupo1 from "@/assets/desaprender-grupo-1.jpg";
import desaprenderGrupo2 from "@/assets/desaprender-grupo-2.jpg";
import desaprenderDinamica from "@/assets/desaprender-dinamica.jpg";
import retreatLandscape from "@/assets/retreat-landscape.jpg";
import desaprenderExtra1 from "@/assets/desaprender-extra-1.jpg";
import desaprenderExtra2 from "@/assets/desaprender-extra-2.jpg";
import desaprenderExtra3 from "@/assets/desaprender-extra-3.jpg";

const WHATSAPP_URL = "https://wa.me/5491162720879";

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

const qualities = [
  { icon: Eye, title: "Observación", desc: "Otras maneras de observar los procesos de aprendizaje y las infancias desde una perspectiva psicoemocional integral y transpersonal." },
  { icon: Heart, title: "Integración", desc: "Conectar el campo de las ideas pedagógicas con las emociones y el cuerpo, iniciando un proceso de integración de tu práctica." },
  { icon: Compass, title: "Marco simbólico", desc: "Un marco simbólico de referencia para observar tus prácticas pedagógicas, a tus alumnos, hijos e inclusive cualquier proceso de aprendizaje." },
  { icon: Lightbulb, title: "Equilibrio", desc: "Criterios para observarte a la hora de acompañar procesos de forma equilibrada." },
  { icon: BookOpen, title: "Mirada integral", desc: "Una mirada integral que conecta la vida con el aprendizaje." },
];

const testimonials = [
  {
    text: "Gracias a ustedes por enriquecerme con más sabiduría. Desaprender me dejó una gran perspectiva hacia donde voy en el plano educativo.",
  },
  {
    text: "DesAprender fue una experiencia que cambió mi manera de entender el acompañamiento. Profundo, humano, transformador.",
    author: "Carlos R.",
  },
  {
    text: "Germán tiene una capacidad única para abrir espacios donde lo profundo se vuelve accesible. Su trabajo me transformó como educadora y como persona.",
    author: "María L.",
  },
];

const Desaprender = () => {
  return (
    <Layout>
      {/* Hero with background image */}
      <section className="relative pt-28 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={desaprenderHero} alt="DesAprender" className="w-full h-full object-cover" />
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
              <Sparkles className="w-6 h-6 text-accent" strokeWidth={1.5} />
              <span className="font-body text-sm tracking-widest uppercase text-primary-foreground/70">
                Formación vivencial
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-primary-foreground mb-2">
              Des)<span className="italic text-accent">aprender</span>
            </h1>
            <p className="font-display text-lg sm:text-xl text-primary-foreground/80 mb-8">
              Las 7 cualidades del acompañamiento del otro
            </p>
            <p className="font-body text-base lg:text-lg text-primary-foreground/70 max-w-3xl leading-relaxed">
              Una experiencia de formación grupal vivencial que aborda los desafíos del acompañamiento
              de infancias desde una perspectiva integral a través del cuerpo, las emociones y las ideas.
              Más de 500 participantes en 7 países.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Galería fotográfica */}
      <section className="py-12 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="aspect-[4/3] overflow-hidden rounded-sm col-span-2">
                <img src={desaprenderGrupo1} alt="Grupo DesAprender" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img src={desaprenderDinamica} alt="Dinámica vivencial" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img src={desaprenderExtra1} alt="DesAprender experiencia" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img src={desaprenderExtra2} alt="DesAprender grupo" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img src={desaprenderExtra3} alt="DesAprender actividad" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Contenido</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  En el Taller Vivencial DesAprender exploramos 7 cualidades relacionales y psicoemocionales
                  necesarias para el acompañamiento de infancias y procesos de aprendizaje por parte de
                  educadores, madres y padres. Se trata de habilidades que no son parte de las formaciones
                  académicas, sino que se cultivan a lo largo de la vida.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Estas cualidades forman parte del desarrollo que diversas educaciones alternativas han
                  teorizado y puesto en práctica en los últimos 100 años, desde el guía de María Montessori
                  hasta la mediación de A.S. Neill, desde Emmy Pikler hasta la educación libre, e incluso
                  el maestro ignorante de Rancière.
                </p>
              </div>
              <div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Trabajamos con dinámicas vivenciales donde se busca despertar la sabiduría instintiva
                  del cuerpo, para que afloren las emociones y nos permitan arribar a pensamientos e ideas
                  que integren la experiencia.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Diferentes ejercicios traídos de las educaciones alternativas, la psicología social,
                  el enfoque gestáltico y la danza movimiento nos acompañan en el
                  descubrimiento de estas cualidades.
                </p>
                <div className="aspect-[16/10] overflow-hidden rounded-sm">
                  <img src={desaprenderGrupo2} alt="Participantes DesAprender" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Qué aprenderemos */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">
                Qué aprenderemos
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-12">
              Herramientas para el <span className="italic text-accent">acompañamiento</span>
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualities.map((q, i) => (
              <FadeIn key={i} delay={0.08 * i}>
                <div className="p-6 border border-border rounded-sm bg-background hover:border-accent/40 transition-colors h-full">
                  <q.icon className="w-6 h-6 text-accent mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-lg text-foreground mb-2">{q.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{q.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Formatos */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Formatos</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-12">
              Dos modalidades de <span className="italic text-accent">inmersión</span>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="p-8 border border-border rounded-sm bg-card hover:border-accent/40 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-accent" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-foreground">Taller intensivo</h3>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  2 jornadas intensivas de 8 a 10 horas cada una. Requiere voluntad de participación
                  y confianza por parte de los participantes, condición para que el trabajo rinde frutos.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-8 border border-border rounded-sm bg-card hover:border-accent/40 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-accent" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-foreground">Retiro vivencial</h3>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  3 días y 2 noches incluyendo alojamiento y alimentación. Mayor involucramiento
                  de los participantes y mayor impacto psicoemocional de las dinámicas vivenciales.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Imagen paisaje */}
      <section className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
        <img src={retreatLandscape} alt="Paisaje del retiro" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
      </section>

      {/* Equipo */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Equipo</span>
            </div>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-accent mt-1 shrink-0" strokeWidth={1.5} />
              <p className="font-body text-muted-foreground leading-relaxed max-w-3xl">
                La naturaleza de la propuesta requiere un acompañamiento del grupo por parte de personas
                con formación y experiencia en educación alternativa, trabajo en grupos, psicología y
                acompañamiento de procesos. El tipo de trabajo requiere cercanía, por lo que recomendamos la presencia
                de un mínimo de 1 facilitador por cada 20 personas.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Testimonios</span>
              <div className="h-px w-12 bg-accent" />
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="p-6 border border-border rounded-sm bg-card">
                  <Quote className="w-6 h-6 text-accent/40 mb-4" strokeWidth={1} />
                  <p className="font-body text-sm text-muted-foreground leading-relaxed italic mb-4">
                    "{t.text}"
                  </p>
                  {t.author && (
                    <p className="font-body text-xs text-accent font-medium">{t.author}</p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Próxima edición */}
      <section className="py-20 lg:py-28 px-6 sm:px-12 lg:px-16 bg-card">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="font-body text-sm tracking-widest uppercase text-muted-foreground">Próximas ediciones</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-8 text-center">
              ¿Querés participar o traer <span className="italic text-accent">DesAprender</span> a tu ciudad?
            </h2>
            <NextEditionSection slug="desaprender" />
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
};

export default Desaprender;
