import React, { useState } from 'react';
import {
  ROULETTE_OPTIONS,
  WEEKLY_STAR_PRODUCT,
  INITIAL_SUPPORT_NOTES,
  INITIAL_POLL,
  VENDORS_DATA
} from '../data/vendesuenosData';
import { soundEngine } from '../utils/audioSynth';
import { MobileCarousel, MobileExpandableText } from './MobileUI';

export const DynamicsSection = ({ onSelectVendor }) => {
  // 1. Estado de la Ruleta
  const [rouletteRotation, setRouletteRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rouletteResult, setRouletteResult] = useState(null);

  // 2. Estado de Encuentra tu Emprendimiento Favorito (Quiz)
  const [quizCraving, setQuizCraving] = useState('');
  const [quizZone, setQuizZone] = useState('');
  const [quizRecommendation, setQuizRecommendation] = useState(null);

  // 3. Estado del Muro de Apoyo
  const [supportNotes, setSupportNotes] = useState(INITIAL_SUPPORT_NOTES);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteTarget, setNoteTarget] = useState('Para todos los vendedores');
  const [noteMessage, setNoteMessage] = useState('');
  const [noteColor, setNoteColor] = useState('#fef08a');
  const [showNoteForm, setShowNoteForm] = useState(false);

  // 4. Estado de la Encuesta Comunitaria
  const [pollData, setPollData] = useState(INITIAL_POLL);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedPollOption, setSelectedPollOption] = useState(null);

  // Función para girar la Ruleta del Emprendimiento
  const spinRoulette = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setRouletteResult(null);

    // Sonidos de giros
    const tickInterval = setInterval(() => {
      soundEngine.playTick();
    }, 120);

    const extraSpins = 5 + Math.floor(Math.random() * 4); // 5 a 8 vueltas completas
    const randomOptionIndex = Math.floor(Math.random() * ROULETTE_OPTIONS.length);
    const sliceAngle = 360 / ROULETTE_OPTIONS.length;
    const finalAngle = extraSpins * 360 + (360 - randomOptionIndex * sliceAngle - sliceAngle / 2);

    setRouletteRotation(finalAngle);

    setTimeout(() => {
      clearInterval(tickInterval);
      setIsSpinning(false);
      setRouletteResult(ROULETTE_OPTIONS[randomOptionIndex]);
      soundEngine.playWinFanfare();
      soundEngine.playCoinChime();
    }, 3200);
  };

  // Función para buscar emprendimiento según el quiz
  const handleQuizSearch = () => {
    if (!quizCraving) return;

    let matched = VENDORS_DATA[0];
    if (quizCraving === 'fruta') {
      matched = VENDORS_DATA.find((v) => v.category.includes('Frutas')) || VENDORS_DATA[0];
    } else if (quizCraving === 'juane') {
      matched = VENDORS_DATA.find((v) => v.category.includes('Comida')) || VENDORS_DATA[1];
    } else if (quizCraving === 'refresco') {
      matched = VENDORS_DATA.find((v) => v.category.includes('Bebidas')) || VENDORS_DATA[3];
    } else if (quizCraving === 'artesania') {
      matched = VENDORS_DATA.find((v) => v.category.includes('Artesanías')) || VENDORS_DATA[2];
    } else if (quizCraving === 'pescado') {
      matched = VENDORS_DATA.find((v) => v.category.includes('Pescados')) || VENDORS_DATA[4];
    }

    setQuizRecommendation(matched);
    soundEngine.playCoinChime();
  };

  // Publicar nota en el Muro de Apoyo
  const handleAddSupportNote = (e) => {
    e.preventDefault();
    if (!noteAuthor.trim() || !noteMessage.trim()) return;

    const newNote = {
      id: `n-${Date.now()}`,
      author: noteAuthor.trim(),
      target: noteTarget,
      message: noteMessage.trim(),
      color: noteColor,
      date: 'Ahora mismo',
      likes: 1
    };

    setSupportNotes([newNote, ...supportNotes]);
    setNoteAuthor('');
    setNoteMessage('');
    setShowNoteForm(false);
    soundEngine.playCoinChime();
  };

  const handleLikeNote = (id) => {
    setSupportNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, likes: n.likes + 1 } : n))
    );
    soundEngine.playTick();
  };

  // Votar en la Encuesta Comunitaria
  const handleVote = (optionId) => {
    if (hasVoted) return;

    soundEngine.playCoinChime();
    setHasVoted(true);
    setSelectedPollOption(optionId);

    setPollData((prev) => {
      const newTotal = prev.totalVotes + 1;
      const updatedOptions = prev.options.map((opt) => {
        const votes = opt.id === optionId ? opt.votes + 1 : opt.votes;
        return {
          ...opt,
          votes,
          percentage: Math.round((votes / newTotal) * 100)
        };
      });

      return {
        ...prev,
        totalVotes: newTotal,
        options: updatedOptions
      };
    });
  };

  return (
    <section id="herramientas" className="dynamics-vendesuenos-section">
      <div className="section-container">
        <div className="section-title-centered">
          <span className="section-kicker-badge">🎉 Dinámicas y Participación</span>
          <h2 className="section-title-large">
            Vive la Experiencia <span className="text-orange-gradient">Mi Venta, Mi Futuro</span>
          </h2>
          <p className="section-lead-subtitle">
            Juega en la ruleta, descubre el producto de la semana, encuentra tu antojo ideal y deja palabras de aliento a los trabajadores ambulantes.
          </p>
        </div>

        {/* -------------------------------------------------------------
            DINÁMICA 1: EL PRODUCTO DE LA SEMANA
           ------------------------------------------------------------- */}
        <div className="weekly-star-card-container">
          <div className="weekly-star-card">
            <div className="weekly-media-col">
              <img src={WEEKLY_STAR_PRODUCT.image} alt={WEEKLY_STAR_PRODUCT.productName} className="weekly-main-img" />
              <span className="weekly-badge-ribbon">⭐ {WEEKLY_STAR_PRODUCT.badge}</span>
            </div>

            <div className="weekly-content-col">
              <span className="weekly-kicker-tag">ESTA SEMANA EN EL MALECÓN</span>
              <h3 className="weekly-product-title">{WEEKLY_STAR_PRODUCT.title}</h3>
              <p className="weekly-vendor-sub">{WEEKLY_STAR_PRODUCT.subtitle}</p>

              <div className="weekly-pricing-box">
                <span className="weekly-current-price">{WEEKLY_STAR_PRODUCT.specialPrice}</span>
                <span className="weekly-old-price">{WEEKLY_STAR_PRODUCT.originalPrice}</span>
                <span className="weekly-discount-pill">{WEEKLY_STAR_PRODUCT.discountTag}</span>
              </div>

              <MobileExpandableText
                className="weekly-story-text"
                title={WEEKLY_STAR_PRODUCT.title}
                subtitle={WEEKLY_STAR_PRODUCT.location}
                maxLength={95}
                text={WEEKLY_STAR_PRODUCT.storySnippet}
              />

              <div className="weekly-card-meta">
                <span>📍 {WEEKLY_STAR_PRODUCT.location}</span>
                <span>🔥 {WEEKLY_STAR_PRODUCT.soldThisWeek} juanes servidos esta semana</span>
              </div>

              <div className="weekly-card-actions">
                <a
                  href={`https://wa.me/${WEEKLY_STAR_PRODUCT.vendorPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('¡Hola Don Segundo! Vi el Producto de la Semana en Mi Venta, Mi Futuro y quiero pedir el Juane Especial con la promo de S/. 12.00.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-weekly-order-wa"
                >
                  💬 Pedir por WhatsApp con Descuento
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            DINÁMICA 2: LA RULETA DEL EMPRENDIMIENTO & ENCUENTRA TU ANTOJO
           ------------------------------------------------------------- */}
        <div className="dynamics-two-cols-grid">
          {/* Columna Izquierda: Ruleta del Emprendimiento */}
          <div className="dynamic-box-card roulette-box">
            <div className="dynamic-box-header">
              <span className="box-icon">🎡</span>
              <div>
                <h3 className="dynamic-box-title">La Ruleta del Emprendimiento</h3>
                <p className="dynamic-box-desc">¡Gira la ruleta y gana sorpresas, yapas o bendiciones amazónicas!</p>
              </div>
            </div>

            <div className="roulette-wheel-wrapper">
              <div className="roulette-pointer-needle">▼</div>
              <div
                className="roulette-wheel-disc"
                style={{
                  transform: `rotate(${rouletteRotation}deg)`,
                  transition: isSpinning ? 'transform 3.2s cubic-bezier(0.15, 0.9, 0.2, 1)' : 'none'
                }}
              >
                {ROULETTE_OPTIONS.map((opt, i) => {
                  const angle = (360 / ROULETTE_OPTIONS.length) * i;
                  return (
                    <div
                      key={i}
                      className="roulette-slice"
                      style={{
                        transform: `rotate(${angle}deg)`,
                        backgroundColor: opt.color
                      }}
                    >
                      <span className="slice-text">{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                className={`btn-spin-roulette ${isSpinning ? 'disabled' : ''}`}
                onClick={spinRoulette}
                disabled={isSpinning}
              >
                {isSpinning ? '¡Girando...!' : '¡GIRAR!'}
              </button>
            </div>

            {rouletteResult && (
              <div className="roulette-result-card animate-pop-in">
                <div className="result-sparkles">✨ 🎉 ✨</div>
                <h4 className="result-title">{rouletteResult.text}</h4>
                <p className="result-prize-detail">{rouletteResult.prize}</p>
                <small className="result-note">Muestra esta pantalla al vendedor para hacer válida tu yapa o saludo.</small>
              </div>
            )}
          </div>

          {/* Columna Derecha: Encuentra tu Emprendimiento Favorito */}
          <div className="dynamic-box-card finder-box">
            <div className="dynamic-box-header">
              <span className="box-icon">🧭</span>
              <div>
                <h3 className="dynamic-box-title">Encuentra tu Emprendimiento Favorito</h3>
                <p className="dynamic-box-desc">¿No sabes qué comer o comprar hoy en Iquitos? Te ayudamos en 2 clics.</p>
              </div>
            </div>

            <div className="finder-form-steps">
              <div className="finder-step">
                <label className="step-label">1. ¿Qué se te antoja hoy?</label>
                <div className="craving-options-grid">
                  <button
                    type="button"
                    className={`craving-chip ${quizCraving === 'fruta' ? 'active' : ''}`}
                    onClick={() => setQuizCraving('fruta')}
                  >
                    🥭 Aguaje o Pijuayo fresco
                  </button>
                  <button
                    type="button"
                    className={`craving-chip ${quizCraving === 'juane' ? 'active' : ''}`}
                    onClick={() => setQuizCraving('juane')}
                  >
                    🍗 Juane o Tacacho calientito
                  </button>
                  <button
                    type="button"
                    className={`craving-chip ${quizCraving === 'refresco' ? 'active' : ''}`}
                    onClick={() => setQuizCraving('refresco')}
                  >
                    ❄️ Camu Camu helado para el calor
                  </button>
                  <button
                    type="button"
                    className={`craving-chip ${quizCraving === 'pescado' ? 'active' : ''}`}
                    onClick={() => setQuizCraving('pescado')}
                  >
                    🐟 Paiche asado en hoja de bijao
                  </button>
                  <button
                    type="button"
                    className={`craving-chip ${quizCraving === 'artesania' ? 'active' : ''}`}
                    onClick={() => setQuizCraving('artesania')}
                  >
                    👜 Artesanía de chambira hecha a mano
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="btn-discover-match"
                onClick={handleQuizSearch}
                disabled={!quizCraving}
              >
                🔍 Descubrir Puesto Ambulante Recomendado
              </button>

              {quizRecommendation && (
                <div className="quiz-result-match-box animate-pop-in">
                  <div className="match-header">
                    <img src={quizRecommendation.image} alt={quizRecommendation.name} className="match-avatar" />
                    <div>
                      <span className="badge-match-tag">¡Recomendación Perfecta para ti!</span>
                      <h4 className="match-name">{quizRecommendation.name}</h4>
                      <p className="match-alias">"{quizRecommendation.alias}"</p>
                    </div>
                  </div>
                  <p className="match-detail">📍 <strong>Ubicación:</strong> {quizRecommendation.locationDetail}</p>
                  <p className="match-hours">⏰ <strong>Horario:</strong> {quizRecommendation.hours}</p>

                  <div className="match-actions">
                    <a
                      href={`https://wa.me/${quizRecommendation.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('¡Hola! El test de Mi Venta, Mi Futuro me recomendó tu puesto. ¿Tienes disponibles tus productos ahora?')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-match-wa"
                    >
                      💬 Escribirle por WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-match-view"
                      onClick={() => onSelectVendor(quizRecommendation.id)}
                    >
                      Ver su historia
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            DINÁMICA 3: MURO DE APOYO & ENCUESTA COMUNITARIA
           ------------------------------------------------------------- */}
        <div id="comunidad" className="dynamics-two-cols-grid mt-8">
          {/* Muro de Apoyo a los Vendedores */}
          <div className="dynamic-box-card wall-box">
            <div className="dynamic-box-header flex-between">
              <div className="flex-header-info">
                <span className="box-icon">💌</span>
                <div>
                  <h3 className="dynamic-box-title">Muro de Apoyo a los Vendedores</h3>
                  <p className="dynamic-box-desc">Deja un mensaje de ánimo y gratitud que inspire su jornada diaria.</p>
                </div>
              </div>
              <button
                type="button"
                className="btn-open-note-form"
                onClick={() => setShowNoteForm(!showNoteForm)}
              >
                {showNoteForm ? 'Cerrar' : '+ Pegar Nota'}
              </button>
            </div>

            {/* Formulario para agregar nota adhesiva */}
            {showNoteForm && (
              <form onSubmit={handleAddSupportNote} className="note-creation-form animate-slide-down">
                <div className="form-row-inputs">
                  <input
                    type="text"
                    placeholder="Tu nombre (ej. Marita de Punchana)"
                    value={noteAuthor}
                    onChange={(e) => setNoteAuthor(e.target.value)}
                    required
                    className="note-input"
                  />
                  <select
                    value={noteTarget}
                    onChange={(e) => setNoteTarget(e.target.value)}
                    className="note-select"
                  >
                    <option value="Para todos los vendedores">Para todos los vendedores</option>
                    {VENDORS_DATA.map((v) => (
                      <option key={v.id} value={`Para ${v.name}`}>Para {v.name} ({v.alias})</option>
                    ))}
                  </select>
                </div>

                <textarea
                  placeholder="Escribe tus palabras de cariño, aliento o recomendación..."
                  value={noteMessage}
                  onChange={(e) => setNoteMessage(e.target.value)}
                  required
                  rows={3}
                  className="note-textarea"
                />

                <div className="note-color-picker-row">
                  <span className="color-label">Color de nota:</span>
                  <div className="color-dots">
                    {['#fef08a', '#fed7aa', '#bbf7d0', '#fbcfe8', '#bae6fd'].map((color) => (
                      <button
                        key={color}
                        type="button"
                        className={`color-dot-btn ${noteColor === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setNoteColor(color)}
                      />
                    ))}
                  </div>

                  <button type="submit" className="btn-submit-note">
                    📌 Pegar en el Muro
                  </button>
                </div>
              </form>
            )}

            {/* Mosaico de Notas Adhesivas */}
            <MobileCarousel className="sticky-notes-mosaic" itemCount={supportNotes.length}>
              {supportNotes.map((note) => (
                <div
                  key={note.id}
                  className="sticky-note-card"
                  style={{ backgroundColor: note.color }}
                >
                  <div className="note-pin-tack">📌</div>
                  <span className="note-target-tag">{note.target}</span>
                  <MobileExpandableText
                    className="note-body-text"
                    title={note.target}
                    subtitle={`De: ${note.author}`}
                    maxLength={85}
                    text={note.message}
                  >
                    "{note.message}"
                  </MobileExpandableText>
                  <div className="note-footer-meta">
                    <strong className="note-author">{note.author}</strong>
                    <button
                      type="button"
                      className="btn-like-note"
                      onClick={() => handleLikeNote(note.id)}
                    >
                      ❤️ {note.likes}
                    </button>
                  </div>
                </div>
              ))}
            </MobileCarousel>
          </div>

          {/* Encuesta Comunitaria en Vivo */}
          <div className="dynamic-box-card poll-box">
            <div className="dynamic-box-header">
              <span className="box-icon">📊</span>
              <div>
                <h3 className="dynamic-box-title">Encuesta Comunitaria en Vivo</h3>
                <p className="dynamic-box-desc">Tu voto ayuda a los ambulantes a saber qué productos preparar más.</p>
              </div>
            </div>

            <div className="poll-content-card">
              <h4 className="poll-question-title">{pollData.question}</h4>
              <p className="poll-total-votes">Total de votos registrados: <strong>{pollData.totalVotes}</strong></p>

              <div className="poll-options-list">
                {pollData.options.map((option) => {
                  const isUserChoice = selectedPollOption === option.id;

                  return (
                    <div
                      key={option.id}
                      className={`poll-option-item ${hasVoted ? 'voted-mode' : ''} ${isUserChoice ? 'user-selected' : ''}`}
                      onClick={() => !hasVoted && handleVote(option.id)}
                    >
                      <div className="poll-option-header">
                        <span className="option-label">
                          {isUserChoice ? '✓ ' : ''}{option.label}
                        </span>
                        {hasVoted && (
                          <span className="option-percentage-tag">{option.percentage}%</span>
                        )}
                      </div>

                      {hasVoted ? (
                        <div className="poll-progress-bar-bg">
                          <div
                            className="poll-progress-fill"
                            style={{ width: `${option.percentage}%` }}
                          />
                        </div>
                      ) : (
                        <button type="button" className="btn-vote-choice">
                          Votar por esta opción
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {hasVoted && (
                <div className="poll-thankyou-message">
                  🎉 ¡Gracias por votar! Tu opinión impulsa a los ambulantes de Iquitos a organizarse mejor.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

