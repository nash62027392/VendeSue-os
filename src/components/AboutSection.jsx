import React from 'react';

export const AboutSection = () => {
  const pillars = [
    {
      icon: "🏪",
      title: "Visibilidad en el Mapa de Iquitos",
      desc: "Los mototaxistas, vecinos y turistas pueden ubicar en segundos en qué esquina o mercado está su carretilla favorita hoy."
    },
    {
      icon: "📲",
      title: "Contacto Directo por WhatsApp",
      desc: "Sin intermediarios ni comisiones. El comprador se comunica directamente con el vendedor para pedir pedidos o separar su juane."
    },
    {
      icon: "💳",
      title: "Inclusión Financiera con Yape y Plin",
      desc: "Fomentamos el cobro digital rápido y seguro frente a las altas temperaturas de la selva, evitando robos y pérdidas de cambio."
    },
    {
      icon: "❤️",
      title: "Dignificación del Trabajo Ambulante",
      desc: "Contamos las historias de vida, madrugadas y sueños detrás de cada puesto de comida, fruta fresca o artesanía loretana."
    }
  ];

  return (
    <section className="about-vendesuenos-section">
      <div className="section-container">
        <div className="about-header-badge">
          <span>🌿 Identidad Amazónica y Solidaria</span>
        </div>

        <h2 className="about-main-title">
          ¿Qué es <span className="text-orange-gradient">Mi Venta, Mi Futuro</span> y cuál es su propósito?
        </h2>

        <p className="about-lead-paragraph">
          En las cálidas calles de <strong>Iquitos, Perú</strong>, cientos de hombres y mujeres se levantan a las 3:00 a.m. para preparar tacachos, pelar aguaje recién llegado del río y tejer artesanías con fibras del bosque. 
          <strong> Mi Venta, Mi Futuro</strong> es la primera plataforma comunitaria que digitaliza y da voz a los vendedores ambulantes de nuestra ciudad, conectándolos con miles de compradores sin cobrarles ni un solo sol de comisión.
        </p>

        <div className="pillars-cards-grid">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-feature-card">
              <div className="pillar-icon-box">{pillar.icon}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Banner de impacto en Loreto */}
        <div className="loreto-impact-strip">
          <div className="impact-col">
            <span className="impact-number">S/. 0.00</span>
            <span className="impact-desc">Costo para el vendedor ambulante</span>
          </div>
          <div className="impact-divider"></div>
          <div className="impact-col">
            <span className="impact-number">+250</span>
            <span className="impact-desc">Puestos mapeados en Belén, Plaza 28 y Malecón</span>
          </div>
          <div className="impact-divider"></div>
          <div className="impact-col">
            <span className="impact-number">100%</span>
            <span className="impact-desc">Apoyo al sustento familiar loretano</span>
          </div>
        </div>
      </div>
    </section>
  );
};

