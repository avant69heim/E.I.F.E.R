import { Component, inject } from '@angular/core';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { ContactForm } from '../../../shared/ui/contact-form/contact-form';
import { Footer } from '../../../shared/ui/footer/footer';
import { AutoplayVideo } from '../../../core/video/autoplay-video.directive';
import { VideoModalService } from '../../../core/video/video-modal.service';
import { PROFESSOR } from '../../../core/contact/professor';
import {
  BrandInfo,
  ContactContent,
  Flagship,
  FooterContent,
  Program,
  TeamMember,
  VideoCard,
} from '../../../core/models/landing.model';

/** Landing 13 — "Momentum": cinematic, full-bleed, kinetic edge-to-edge type.
 *  Framed as an ACADEMY (E.I.F.E.R): the training catalog leads and English
 *  I.T.H. 12 is presented as the flagship course, not the whole offer. */
@Component({
  selector: 'app-landing-thirteen',
  imports: [ThemeToggle, ContactForm, Footer, AutoplayVideo],
  templateUrl: './landing-thirteen.html',
  styleUrl: './landing-thirteen.scss',
})
export class LandingThirteen {
  private readonly modal = inject(VideoModalService);

  protected readonly brand: BrandInfo = { name: 'E.I.F.E.R', logo: 'assets/icons/e.i.f.e.r.png' };

  protected readonly nav = [
    { label: 'Cursos', href: '#catalog' },
    { label: 'Insignia', href: '#flagship' },
    { label: 'Método', href: '#method' },
    { label: 'Equipo', href: '#team' },
    { label: 'Videos', href: '#videos' },
  ];

  protected readonly hero = {
    badge: '● Academia E.I.F.E.R · Formación profesional e idiomas',
    titleTop: 'IMPULSA',
    titleAccent: 'TU FUTURO',
    sub: 'Academia E.I.F.E.R: +14 programas en idiomas, salud, tecnología y formación empresarial. Nuestro curso insignia es Inglés I.T.H. 12 Paso a Paso, guiado por el Lcdo. José A. Echenique.',
    primary: { label: 'Inscríbete', href: '#contact' },
    secondary: { label: 'Ver los cursos', href: '#catalog' },
    // English-classroom clip (Pexels 5198159). Renamed from hero-13.mp4 so
    // browsers don't serve the previously cached (unrelated) video.
    videoSrc: 'assets/videos/hero-13-class.mp4',
    // Portrait teacher-student clip (Pexels 8342758) served to portrait
    // viewports via <source media> so phones get a properly framed video.
    videoSrcPortrait: 'assets/videos/hero-13-class-portrait.mp4',
    poster: 'assets/images/hero-13-poster.jpg',
  };

  // Areas of the academy — communicates breadth in a single visual beat.
  protected readonly marquee = ['Inglés', 'Farmacia', 'Inteligencia Artificial', 'Turismo', 'Liderazgo', 'Ventas', 'Oratoria', 'Hotelería'];

  // Honest figures sourced from the official E.I.F.E.R brochure — no invented
  // student counts or ratings.
  protected readonly stats = [
    { value: '+14', label: 'programas y talleres' },
    { value: '4', label: 'áreas de formación' },
    { value: 'I.T.H. 12', label: 'curso insignia de inglés' },
    { value: '24/7', label: 'atención por WhatsApp' },
  ];

  /** Official training catalog from the E.I.F.E.R brochure (2026).
   *  Courses are sold to individuals; workshops are B2B (in-company). */
  protected readonly catalog = {
    // NOTE: duration/mode on the non-flagship courses are PLACEHOLDER values
    // to fill the cards — replace with the real figures when available.
    courses: [
      { name: '¿Qué es?', category: 'course', icon: 'language', featured: true, duration: '4 meses', mode: 'Online y presencial', text: 'I.T.H. (inglés para Turismo y Hotelería) 12 Paso a Paso es un método práctico y modular diseñado para profesionales y estudiantes. Cada uno de los 12 pasos se centra en una habilidad clave (vocabulario técnico, interacción con clientes, comunicación por escrito, etc.) y se enseña mediante situaciones reales. El método incorpora el principio 20/80: prioriza el 20% del contenido lingüístico y funcional que genera el 80% de la comunicación útil en entornos turísticos, hoteleros y la vida cotidiana.' },
      { name: 'Auxiliar de farmacia', category: 'course', icon: 'health', duration: '3 meses', mode: 'Presencial', text: 'Fórmate para un rol con demanda real en el sector salud.' },
      { name: 'Inteligencia artificial aplicada', category: 'course', icon: 'ai', duration: '8 semanas', mode: 'Online', text: 'Aprende a usar las herramientas que están redefiniendo el trabajo.' },
    ] satisfies readonly Program[],
    workshops: [
      { name: 'Atención al cliente e inteligencia emocional', category: 'workshop' },
      { name: 'Táctica de venta y comercialización', category: 'workshop' },
      { name: 'Liderazgo en la cultura empresarial', category: 'workshop' },
      { name: 'Manejo de quejas y resolución de conflictos', category: 'workshop' },
      { name: 'Oratoria', category: 'workshop' },
      { name: 'Servicio de sala restaurant', category: 'workshop' },
      { name: 'Bartender', category: 'workshop' },
      { name: 'Recepción general y de hotel', category: 'workshop' },
      { name: 'Comercialización del negocio y el turismo', category: 'workshop' },
      { name: 'Rutas y circuitos turísticos', category: 'workshop' },
      { name: 'Conversatorio del turismo', category: 'workshop' },
    ] satisfies readonly Program[],
    b2b: {
      label: 'Formación para empresas',
      title: 'Capacitación in-company a la medida de tu equipo',
      text: 'Diseñamos talleres para tu empresa según sus necesidades: presencial u online, con certificación y seguimiento. Solicita una propuesta a medida y potencia el talento de tu organización.',
      image: 'assets/images/eifer/innovation-classroom.jpg',
      cta: { label: 'Solicitar cotización', href: '#contact' },
    },
    note: 'Y más, según la necesidad de tu empresa.',
  };

  /** Flagship English course — kept as ONE distinguished band (the old 80/20
   *  and "live classes" bands were merged to stop over-exposing one product). */
  protected readonly flagship: Flagship = {
    eyebrow: 'Curso insignia',
    badge: 'Inglés I.T.H. 12',
    title: 'El 20% del inglés que te da el 80% de los resultados',
    text: 'Aplicamos la ley de Pareto: un grupo reducido de palabras y estructuras aparece en casi todas tus conversaciones, y nos enfocamos en ese 20% esencial. Súmale clases en vivo con el Lcdo. Echenique —en grupos reducidos o uno a uno, online y presencial— y hablarás de forma útil desde el primer día.',
    image: 'assets/images/pareto.svg',
    bullets: [
      '80% de resultados con el 20% de esfuerzo',
      'Clases en vivo: grupos reducidos y 1 a 1',
      'Online y presencial · conversación desde el día uno',
      'Preparación y certificación de tu nivel',
    ],
    cta: { label: 'Empieza el curso insignia', href: '#contact' },
  };

  protected readonly method = {
    eyebrow: 'Metodología',
    title: 'Cómo formamos',
    subtitle: 'Un sistema probado en cuatro fases, aplicado a todos nuestros programas.',
    steps: [
      { no: '01', icon: 'search', title: 'Diagnóstico', text: 'Evaluamos tu punto de partida y fijamos objetivos claros desde el primer día.' },
      { no: '02', icon: 'waves', title: 'Inmersión', text: 'Práctica intensiva y aplicada, con feedback inmediato en cada sesión.' },
      { no: '03', icon: 'layers', title: 'Consolidación', text: 'Reforzamos conocimientos, ritmo y confianza con retos y casos reales.' },
      { no: '04', icon: 'award', title: 'Certificación', text: 'Acreditamos tus competencias al completar cada programa.' },
    ],
  };

  /** Academy direction + instructor team (replaces the single-teacher block,
   *  resolving the contradiction with the "multidisciplinary team" manifesto). */
  protected readonly team = {
    eyebrow: 'Dirección y equipo',
    title: 'Dirigida por el Lcdo. José A. Echenique',
    text: 'La Academia E.I.F.E.R combina experiencia en turismo, idiomas y gestión empresarial con un equipo multidisciplinario de instructores. Formación práctica: simulaciones reales, mentorías personalizadas y acompañamiento cercano hasta que alcanzas tu meta.',
    image: 'assets/images/eifer/classroom.jpg',
    level: 'E.I.F.E.R',
    credentials: ['Tourism Teacher', 'Formador de idiomas', 'Consultor de Turismo', 'Atención al cliente'],
    stats: [
      { value: '24/7', label: 'atención disponible' },
      { value: '100%', label: 'compromiso' },
      { value: '2026', label: 'E.I.F.E.R' },
    ],
    specialties: ['Inglés para turismo', 'Conversación', 'Business English', 'Formación'],
    membersLabel: 'Nuestro equipo de instructores',
    // PLACEHOLDER instructors — sample names/roles to be replaced with the
    // real staff once provided by the client.
    members: [
      { name: 'Instructor de muestra', role: 'Idiomas · Conversación', avatar: 'assets/images/avatar-1.svg' },
      { name: 'Instructora de muestra', role: 'Salud · Auxiliar de farmacia', avatar: 'assets/images/avatar-2.svg' },
      { name: 'Instructor de muestra', role: 'Tecnología · IA aplicada', avatar: 'assets/images/avatar-3.svg' },
    ] satisfies readonly TeamMember[],
  };

  /** Mission, vision and team (brochure pp. 4-8) distilled into one manifesto
   *  section instead of four corporate blocks. */
  protected readonly manifesto = {
    eyebrow: 'Nuestra razón de ser',
    title: 'La academia referente de Latinoamérica en capacitación innovadora',
    text: 'En un mundo laboral en constante evolución, la Academia E.I.F.E.R es tu aliado estratégico: formamos talentos con destrezas avanzadas y herramientas disruptivas, para que la excelencia y la innovación impulsen el progreso de personas y empresas.',
    image: 'assets/images/eifer/education-icons.jpg',
    pillars: [
      {
        label: 'Misión',
        text: 'Ofrecer talleres y cursos de vanguardia que equipan a profesionales con herramientas prácticas y destrezas esenciales para crecer en sus puestos de trabajo.',
      },
      {
        label: 'Finalidad',
        text: 'Dotarte de herramientas actualizadas para alcanzar máxima eficiencia, crecimiento sostenible y adaptación a un mundo laboral en transformación.',
      },
      {
        label: 'Quiénes somos',
        text: 'Un equipo multidisciplinario experto en pedagogía, tecnología y gestión empresarial. Cada miembro es un mentor comprometido con tu éxito.',
      },
    ],
  };

  /** Closing quote from the brochure (p. 12). */
  protected readonly quote = {
    text: 'Habrá dos tipos de negocios en el siglo XXI: aquellos que estén en internet y aquellos que ya no existan.',
    author: 'Bill Gates',
  };

  protected readonly stars = [1, 2, 3, 4, 5];

  protected readonly reviews = {
    eyebrow: 'Reseñas',
    title: 'Lo que dicen quienes ya se formaron',
    // PLACEHOLDER reviews spanning several programs — replace with real ones.
    items: [
      { quote: 'En tres meses pasé de bloquearme a presentar en inglés ante clientes. El método funciona de verdad.', author: 'Diego Ramírez', role: 'Alumno · Inglés I.T.H. 12', avatar: 'assets/images/avatar-2.svg', rating: 5 },
      { quote: 'El taller in-company transformó la atención al cliente de todo mi equipo en pocas semanas.', author: 'Nadia Ortega', role: 'Gerente · Formación empresarial', avatar: 'assets/images/avatar-3.svg', rating: 5 },
      { quote: 'El curso de IA aplicada me dio herramientas que uso cada día en el trabajo. Exigente y muy práctico.', author: 'Tomás Vidal', role: 'Alumno · Inteligencia artificial', avatar: 'assets/images/avatar-1.svg', rating: 5 },
    ],
  };

  protected readonly gallery = {
    eyebrow: 'En TikTok',
    title: 'Míranos en acción',
    // Thumbnails are stored locally (assets/images/tiktok/{id}.jpg): TikTok CDN
    // URLs are signed and expire, which would silently break the gallery.
    videos: [
      { id: '7654983584444419349', thumb: 'assets/images/tiktok/7654983584444419349.jpg', title: 'Domina el inglés, paso a paso', tag: 'I.T.H. 12' },
      { id: '7654607461969710356', thumb: 'assets/images/tiktok/7654607461969710356.jpg', title: 'Nuevo ciclo en octubre', tag: 'Inscripción' },
      { id: '7652367061242465557', thumb: 'assets/images/tiktok/7652367061242465557.jpg', title: 'Online y presencial', tag: 'Modalidad' },
      { id: '7652088899833040148', thumb: 'assets/images/tiktok/7652088899833040148.jpg', title: 'Cupos limitados', tag: 'Inscripción' },
      { id: '7651631026581556500', thumb: 'assets/images/tiktok/7651631026581556500.jpg', title: 'Te invitamos al I.T.H.', tag: 'Invitación' },
      { id: '7650540401933225237', thumb: 'assets/images/tiktok/7650540401933225237.jpg', title: 'Programa de 4 meses', tag: 'Programa' },
    ] satisfies readonly VideoCard[],
  };

  protected readonly contact: ContactContent = {
    eyebrow: 'Contacto',
    title: 'Da el primer paso hoy',
    subtitle: 'Cuéntanos qué quieres aprender y te asesoramos para elegir el programa ideal.',
    person: PROFESSOR,
    interests: [
      { value: 'ith12', label: 'Inglés I.T.H. 12 Paso a Paso' },
      { value: 'farmacia', label: 'Auxiliar de farmacia' },
      { value: 'ia', label: 'Inteligencia artificial' },
      { value: 'empresas', label: 'Formación para empresas (B2B)' },
      { value: 'otro', label: 'Otro / aún no lo sé' },
    ],
  };

  protected readonly footer: FooterContent = {
    tagline: 'E.I.F.E.R · Espacio de Innovación y Formación Echenique y Rodríguez. Academia de formación profesional e idiomas.',
    columns: [
      {
        title: 'Academia',
        links: [
          { label: 'Cursos', href: '#catalog' },
          { label: 'Curso insignia', href: '#flagship' },
          { label: 'Equipo', href: '#team' },
          { label: 'Videoteca', href: '#videos' },
        ],
      },
      {
        title: 'Formación',
        links: [
          { label: 'Inglés I.T.H. 12 Paso a Paso', href: '#catalog' },
          { label: 'Auxiliar de farmacia', href: '#catalog' },
          { label: 'Inteligencia artificial', href: '#catalog' },
          { label: 'Formación para empresas', href: '#catalog' },
        ],
      },
      {
        title: 'Contacto',
        links: [
          { label: 'Inscríbete', href: '#contact' },
          { label: 'eiferecheniquerodriguez@gmail.com', href: 'mailto:eiferecheniquerodriguez@gmail.com' },
        ],
      },
    ],
  };

  protected play(id: string): void {
    this.modal.open(id);
  }
}
