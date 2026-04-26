import React, { useState } from "react";

type Page =
  | "inicio"
  | "cursos"
  | "nosotros"
  | "metodologia"
  | "precios"
  | "empresas"
  | "faq"
  | "contacto";

const whatsapp =
  "https://wa.me/549XXXXXXXXXX?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20Skillear";

export default function App() {
  const [page, setPage] = useState<Page>("inicio");

  return (
    <main style={styles.page}>
      <Header page={page} setPage={setPage} />

      {page === "inicio" && <Home setPage={setPage} />}
      {page === "cursos" && <Courses />}
      {page === "nosotros" && <About />}
      {page === "metodologia" && <Methodology />}
      {page === "precios" && <Prices />}
      {page === "empresas" && <Companies />}
      {page === "faq" && <FAQ />}
      {page === "contacto" && <Contact />}

      <Footer />
    </main>
  );
}

function Header({
  page,
  setPage,
}: {
  page: Page;
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}) {
  const items: [Page, string][] = [
    ["inicio", "Inicio"],
    ["cursos", "Cursos"],
    ["nosotros", "Nosotros"],
    ["metodologia", "Metodología"],
    ["precios", "Precios"],
    ["empresas", "Empresas"],
    ["faq", "FAQ"],
  ];

  return (
    <header style={styles.header}>
      <button onClick={() => setPage("inicio")} style={styles.logoButton}>
        <div style={styles.logoCircle}>S</div>
        <strong style={styles.logoText}>Skillear</strong>
      </button>

      <nav style={styles.nav}>
        {items.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            style={{
              ...styles.navLink,
              borderBottom:
                page === key ? "2px solid #FF5E3A" : "2px solid transparent",
              color: page === key ? "#FFFFFF" : "#CBD5E1",
            }}
          >
            {label}
          </button>
        ))}

        <button style={styles.navButton} onClick={() => setPage("contacto")}>
          Quiero info
        </button>
      </nav>
    </header>
  );
}

function Home({
  setPage,
}: {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}) {
  return (
    <section style={styles.hero}>
      <div style={styles.heroText}>
        <span style={styles.badge}>Academia virtual para empleabilidad joven</span>

        <h1 style={styles.h1}>
          Aprendé habilidades reales para conseguir tu primer trabajo.
        </h1>

        <p style={styles.heroP}>
          Skillear entrena jóvenes con cursos prácticos, simulaciones reales y
          herramientas concretas para entrar al mundo laboral con más seguridad.
        </p>

        <div style={styles.heroActions}>
          <a href={whatsapp} style={styles.primaryButton}>
            Quiero empezar
          </a>

          <button onClick={() => setPage("cursos")} style={styles.secondaryButton}>
            Ver cursos
          </button>
        </div>

        <div style={styles.statsRow}>
          <Stat number="100%" text="online" />
          <Stat number="12 h" text="formación inicial" />
          <Stat number="2" text="clases en vivo" />
        </div>
      </div>

      <div style={styles.heroCard}>
        <p style={styles.blueText}>Curso destacado</p>
        <h2 style={styles.h2}>Ventas desde Cero</h2>

        <p style={styles.text}>
          Aprendé a comunicar, detectar necesidades, manejar objeciones y cerrar
          oportunidades reales.
        </p>

        <ul style={styles.list}>
          <li>✔ 4 módulos grabados</li>
          <li>✔ 2 clases en vivo</li>
          <li>✔ Scripts de venta</li>
          <li>✔ Certificado Skillear</li>
        </ul>

        <div style={styles.priceBox}>
          <small>Precio lanzamiento</small>
          <strong style={styles.price}>ARS 24.900</strong>
        </div>
      </div>

      <div style={styles.sideCards}>
        <MiniCard
          title="El problema"
          text="Muchos jóvenes quieren trabajar, pero no saben por dónde empezar."
        />
        <MiniCard
          title="La oportunidad"
          text="El mercado necesita actitud, comunicación, criterio y herramientas digitales."
        />
        <MiniCard
          title="La solución"
          text="Skillear conecta formación práctica con oportunidades reales."
        />
      </div>
    </section>
  );
}

function Courses() {
  return (
      <section style={styles.companiesSection}>
        <SectionTitle
        title="Cursos diseñados para el trabajo real"
        subtitle="Empezamos con ventas y luego ampliamos hacia finanzas, logística, administración y herramientas digitales."
      />

      <div style={styles.courseGrid}>
        <CourseCard title="Ventas desde Cero" text="Proceso comercial, objeciones, WhatsApp, Instagram y simulaciones reales." />
        <CourseCard title="Finanzas para jóvenes" text="Costos, flujo de caja, presupuesto y finanzas personales." />
        <CourseCard title="Logística y operaciones" text="Stock, distribución, pedidos y Excel aplicado." />
        <CourseCard title="Administración básica" text="Facturación, procesos, organización y documentos comerciales." />
        <CourseCard title="Excel y herramientas digitales" text="Planillas, dashboards, productividad e IA aplicada." />
        <CourseCard title="Empleabilidad" text="CV, LinkedIn, entrevistas y comunicación profesional." />
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <section style={styles.section}>
        <div style={styles.twoCols}>
          <div>
            <p style={styles.blueText}>Quiénes somos</p>
            <h2 style={styles.h2}>
              Una academia creada para cerrar la brecha entre estudiar y trabajar.
            </h2>
            <p style={styles.text}>
              Skillear nace para ayudar a jóvenes a desarrollar habilidades
              prácticas, actuales y aplicables. Creemos que el talento existe,
              pero muchas veces necesita guía, práctica y oportunidades
              concretas.
            </p>
          </div>

          <div style={styles.darkBox}>
            <h3>Nuestra esencia</h3>
            <p>
              No enseñamos teoría desconectada. Entrenamos habilidades para
              resolver situaciones reales: vender, comunicar, organizar, usar
              herramientas y tomar mejores decisiones.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.whiteSection}>
        <div style={styles.grid2}>
          <Card
            title="Misión"
            text="Formar jóvenes en habilidades prácticas que el mundo laboral necesita hoy, convirtiendo potencial en talento real."
          />
          <Card
            title="Visión"
            text="Ser una academia virtual referente en Latinoamérica por impulsar la empleabilidad joven."
          />
        </div>
      </section>
    </>
  );
}

function Methodology() {
  return (
<section style={styles.methodologySection}>
  <div style={styles.methodologyContent}>
    <SectionTitle
      title="Cómo se aprende en Skillear"
      subtitle="Contenido grabado, clases en vivo, práctica guiada y recursos aplicables."
    />

    <div style={styles.grid4}>
      <Card title="1. Aprendés" text="Módulos claros y aplicados al trabajo real." />
      <Card title="2. Practicás" text="Ejercicios, casos reales y simulaciones." />
      <Card title="3. Recibís feedback" text="Clases en vivo con corrección." />
      <Card title="4. Aplicás" text="Herramientas listas para el trabajo." />
    </div>
  </div>
</section>
  );
}

function Prices() {
  return (
<     section style={styles.pricesSection}>
        <div style={styles.pricesContent}>
        <SectionTitle
          light
          title="Precios"
          subtitle="Precio de lanzamiento para la primera cohorte del curso de ventas."
        />

        <div style={styles.grid3}>
          <Price title="Curso grabado" price="ARS 14.900" />
          <Price title="Curso + vivo" price="ARS 24.900" featured />
          <Price title="Premium" price="ARS 49.900" />
        </div>
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section style={styles.companiesSection}>
      <div style={styles.companiesContent}>
        <div style={styles.twoCols}>
          <div>
            <p style={styles.blueText}>Para empresas</p>
            <h2 style={styles.h2}>
              Un semillero de talento joven preparado para trabajar.
            </h2>
            <p style={styles.text}>
              Skillear ayuda a organizaciones a identificar jóvenes con actitud,
              habilidades prácticas y preparación inicial.
            </p>
          </div>

          <div>
            <Card
              title="Acceso a talento"
              text="Perfiles jóvenes formados en habilidades prácticas."
            />
            <Card
              title="Capacitación inicial"
              text="Programas para equipos junior o nuevos ingresos."
            />
            <Card
              title="Impacto social"
              text="Participación en una comunidad que impulsa empleabilidad."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section style={styles.faqSection}>
      <div style={styles.faqContent}>
        <SectionTitle
          title="Preguntas frecuentes"
          subtitle="Respuestas simples para alumnos, familias y empresas."
        />

        <Card
          title="¿Necesito experiencia previa?"
          text="No. El curso inicial está pensado para personas que empiezan desde cero."
        />
        <Card
          title="¿Las clases son online?"
          text="Sí. Hay módulos grabados y encuentros en vivo."
        />
        <Card
          title="¿Entregan certificado?"
          text="Sí. Al completar las actividades principales, recibís certificado Skillear."
        />
        <Card
          title="¿Me garantizan trabajo?"
          text="No prometemos empleo automático. Formamos habilidades reales y conectamos oportunidades."
        />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section style={styles.contact}>
      <h2 style={styles.h2}>Empezá a skillear tu futuro</h2>
      <p style={styles.text}>
        Escribinos por WhatsApp para recibir información sobre la primera cohorte.
      </p>

      <a href={whatsapp} style={styles.primaryButton}>
        Hablar por WhatsApp
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <strong>Skillear</strong>
      <p>Aprendé. Practicá. Crecé.</p>
    </footer>
  );
}

function SectionTitle({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle: string;
  light?: boolean;
}) {
  return (
    <div style={{ maxWidth: 850, marginBottom: 40 }}>
      <h2 style={{ ...styles.h2, color: light ? "white" : "#111827" }}>
        {title}
      </h2>
      <p style={{ ...styles.text, color: light ? "#CBD5E1" : "#4B5563" }}>
        {subtitle}
      </p>
    </div>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.text}>{text}</p>
    </div>
  );
}
function CourseCard({ title, text }: { title: string; text: string }) {
  return (
    <div style={styles.courseCard}>
      <h3 style={styles.courseCardTitle}>{title}</h3>
      <p style={styles.courseCardText}>{text}</p>
    </div>
  );
}
function MiniCard({ title, text }: { title: string; text: string }) {
  return (
    <div style={styles.miniCard}>
      <h3 style={styles.miniCardTitle}>{title}</h3>
      <p style={styles.miniCardText}>{text}</p>
    </div>
  );
}

function Price({
  title,
  price,
  featured = false,
}: {
  title: string;
  price: string;
  featured?: boolean;
}) {
  return (
    <div style={featured ? styles.priceFeatured : styles.priceCard}>
      <h3>{title}</h3>
      <h2>{price}</h2>
      <p>✔ Acceso al curso</p>
      <p>✔ Material descargable</p>
      <p>✔ Certificado</p>
    </div>
  );
}

function Stat({ number, text }: { number: string; text: string }) {
  return (
    <div style={styles.stat}>
      <strong>{number}</strong>
      <span>{text}</span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    background: "#F5F7FB",
    color: "#111827",
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "14px 18px",
    background: "#080B1A",
    color: "white",
    borderBottom: "1px solid rgba(255,255,255,.1)",
    overflowX: "auto",
  },

  logoButton: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
  },

  logoCircle: {
    minWidth: 42,
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#0056FF,#7B2CFF,#FF5E3A)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
  },

  logoText: {
    fontSize: 22,
  },

  nav: {
    marginLeft: "auto",
    display: "flex",
    gap: 16,
    alignItems: "center",
    whiteSpace: "nowrap",
    overflowX: "auto",
  },

  navLink: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "8px 0",
    fontSize: 14,
  },

  navButton: {
    background: "white",
    color: "#080B1A",
    padding: "10px 18px",
    borderRadius: 999,
    border: "none",
    fontWeight: 700,
    cursor: "pointer",
  },

  hero: {
    display: "grid",
    gridTemplateColumns: "1fr 0.9fr 0.7fr",
    gap: 26,
    padding: "34px 28px",
    background:
      "radial-gradient(circle at 85% 20%, rgba(0,86,255,.35), transparent 30%), radial-gradient(circle at 15% 80%, rgba(255,94,58,.28), transparent 30%), #080B1A",
    color: "white",
    minHeight: "calc(100vh - 74px)",
    alignItems: "center",
  },

  heroText: {
    maxWidth: 650,
    transform:"translateY(-40Px)"
  },

  badge: {
    display: "inline-block",
    border: "1px solid rgba(255,255,255,.2)",
    borderRadius: 999,
    padding: "8px 16px",
    marginBottom: 14,
    color: "#CBD5E1",
    fontSize: 14,
  },

  h1: {
    fontSize: "clamp(20px, 2.5vw, 40px)",
    lineHeight: 1.02,
    margin: "0 0 10px",
    fontWeight: 900,
    letterSpacing: "-2px",
  },

  h2: {
    fontSize: "clamp(20px, 3vw, 25px)",
    lineHeight: 1.15,
    margin: "0 0 14px",
    fontWeight: 900,
    letterSpacing: "-1px",
  },

  heroP: {
    fontSize: 16,
    lineHeight: 1.5,
    color: "#CBD5E1",
    marginBottom: 16,
  },

  heroActions: {
    display: "flex",
    gap: 14,
    flexWrap: "wrap",
    alignItems: "center",
  },

  primaryButton: {
    display: "inline-block",
    background: "linear-gradient(90deg,#0056FF,#FF5E3A)",
    color: "white",
    padding: "13px 24px",
    borderRadius: 999,
    textDecoration: "none",
    fontWeight: 800,
    border: "none",
    cursor: "pointer",
  },

  secondaryButton: {
    background: "transparent",
    color: "white",
    padding: "13px 24px",
    borderRadius: 999,
    fontWeight: 800,
    border: "1px solid rgba(255,255,255,.25)",
    cursor: "pointer",
  },

  statsRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    marginTop: 18,
    transform: "translateY(10px)",
  },

  stat: {
    border: "1px solid rgba(255,255,255,.15)",
    borderRadius: 18,
    padding: "12px 16px",
    background: "rgba(255,255,255,.06)",
    display: "flex",
    flexDirection: "column",
    minWidth: 105,
  },

  heroCard: {
    background: "white",
    color: "#111827",
    padding: 22,
    borderRadius: 15,
    boxShadow: "0 30px 80px rgba(0,0,0,.25)",
    alignSelf: "center",
    marginTop: -65,
  },

  sideCards: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    transform: "translateY(-30px)",
  },

  miniCard: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    padding: 13,
    borderRadius: 19,
    color: "white",
  },

  miniCardTitle: {
    fontSize: 17,
    margin: "0 0 5px",
  },

  miniCardText: {
    fontSize: 12.5,
    lineHeight: 1.35,
    color: "#CBD5E1",
    margin: 0,
  },

  blueText: {
    color: "#0056FF",
    fontWeight: 800,
  },

  text: {
    fontSize: 16,
    lineHeight: 1.6,
    color: "#4B5563",
  },

  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: 1.65,
    fontSize: 16,
  },

  priceBox: {
    background: "#F5F7FB",
    padding: 14,
    borderRadius: 18,
    marginTop: 12,
  },

  price: {
    display: "block",
    fontSize: 24,
    marginTop: 4,
  },

  section: {
    padding: "70px 20px",
    maxWidth: 1180,
    margin: "0 auto",
  },

  whiteSection: {
    padding: "20px 20px 70px",
    background: "white",
  },

  darkSection: {
    padding: "70px 20px",
    background: "#080B1A",
    color: "white",
  },

  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24,
    maxWidth: 1180,
    margin: "0 auto",
  },

  grid4: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 24,
  },

  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 24,
    maxWidth: 1180,
    margin: "0 auto",
  },

  twoCols: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 40,
    maxWidth: 1180,
    margin: "0 auto",
    alignItems: "center",
  },

  card: {
    background: "white",
    padding: 10,
    borderRadius: 22,
    boxShadow: "0 12px 35px rgba(0,0,0,.07)",
    marginBottom: 8,
    transform: "translateY(-30px)",

  },

  cardTitle: {
    fontSize: 24,
    marginTop: 0,
  },

  darkBox: {
    background: "#080B1A",
    color: "white",
    padding: 36,
    borderRadius: 30,
  },

  priceCard: {
    background: "rgba(255,255,255,.08)",
    padding: 32,
    borderRadius: 28,
    color: "white",
  },

  priceFeatured: {
    background: "white",
    color: "#111827",
    padding: 32,
    borderRadius: 28,
    boxShadow: "0 0 0 4px #FF5E3A",
  },

  contact: {
    padding: "80px 20px",
    textAlign: "center",
    background: "white",
    minHeight: "50vh",
  },

  footer: {
    background: "#080B1A",
    color: "white",
    padding: 32,
    textAlign: "center",
    marginTop:-90,
    position:"relative",
    Top:-90,
  },

  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 7,
    maxWidth: 1180,
    margin: "-40px auto 0",
  },
  courseCard: {
    background: "white",
    padding: 10,
    borderRadius: 24,
    boxShadow: "0 12px 35px rgba(0,0,0,.06)",
    minHeight: 180,
  },
  
  courseCardTitle: {
    fontSize: 16,
    lineHeight: 1.2,
    marginTop: 0,
    marginBottom: 10,
    color: "#0056FF",
    fontWeight: 900,
  },
  
  courseCardText: {
    fontSize: 11,
    lineHeight: 1.5,
    color: "#4B5563",
    margin: 0,
  },
  methodologySection: {
    padding: "250px 20px 15px",
    maxWidth: 1180,
    margin: "0 auto",
  },
  methodologyContent: {
    transform: "translateY(-150px)",
  },
  pricesContent: {
    transform: "translateY(-35px)",
  },
  pricesSection: {
    padding: "70px 20px 150px",
    background: "#080B1A",
    color: "white",
  },
  companiesSection: {
    padding: "70px 20px 175px",
    background: "white",
  },
  
  companiesContent: {
    transform: "translateY(10px)",
  },
  faqSection: {
    padding: "70px 20px 0.1px",
    maxWidth: 1180,
    margin: "0 auto",
  },
  
  faqContent: {
    transform: "translateY(-60px)",
  },
};