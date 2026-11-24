import React, { useState, useEffect } from 'react';
import { CATEGORIES, PRESET_IMAGES } from '../data/initialArticles';
import { IconUpload, IconTrash, IconCheck, IconX, IconEye } from './icons';

export const ArticleFormView = ({
  initialData = null,
  onSave,
  onDeleteRequest,
  onCancel
}) => {
  const isEditing = Boolean(initialData && initialData.id);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setCategory(initialData.category || '');
      setImageUrl(initialData.image || '');
      setSummary(initialData.summary || '');
      setContent(initialData.content || '');
    } else {
      setTitle('');
      setCategory('');
      setImageUrl(PRESET_IMAGES[0]?.url || '');
      setSummary('');
      setContent('');
    }
    setErrors({});
  }, [initialData]);

  const validateForm = () => {
    const errs = {};
    if (!title.trim()) {
      errs.title = 'El título del artículo es requerido';
    }
    if (!category) {
      errs.category = 'Selecciona una categoría';
    }
    if (!content.trim()) {
      errs.content = 'Escribe el contenido del artículo';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAction = (newStatus) => {
    if (!validateForm()) return;

    // Obtener fecha actual en formato DD/MM/AAAA
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    // Generar resumen automático si no se indicó
    const generatedSummary = summary.trim() || (content.trim().slice(0, 140) + '...');

    const articlePayload = {
      ...(initialData || {}),
      id: isEditing ? initialData.id : `art-${Date.now()}`,
      title: title.trim(),
      category,
      image: imageUrl.trim() || PRESET_IMAGES[0]?.url,
      summary: generatedSummary,
      content: content.trim(),
      status: newStatus, // 'Publicado' o 'Borrador'
      date: isEditing ? (initialData.date || formattedDate) : formattedDate,
      views: isEditing ? (initialData.views || 0) : 0
    };

    onSave(articlePayload, isEditing);
  };

  const handleCustomImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="article-form-wrapper">
      <div className="form-page-header">
        <h1 className="form-page-title">Crear / editar artículo</h1>
      </div>

      <div className="article-form-card">
        {/* Campo Título */}
        <div className="form-group mb-4">
          <label className="form-label" htmlFor="article-title">
            Título
          </label>
          <input
            id="article-title"
            type="text"
            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
            placeholder="Escribe el título del artículo"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: null }));
            }}
          />
          {errors.title && <span className="field-error-text">{errors.title}</span>}
        </div>

        {/* Fila: Categoría e Imagen destacada */}
        <div className="form-row-two-cols mb-4">
          {/* Columna Categoría */}
          <div className="form-group">
            <label className="form-label" htmlFor="article-category">
              Categoría
            </label>
            <select
              id="article-category"
              className={`form-select ${errors.category ? 'is-invalid' : ''}`}
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) setErrors((prev) => ({ ...prev, category: null }));
              }}
            >
              <option value="">Seleccionar categoría</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error-text">{errors.category}</span>}
          </div>

          {/* Columna Imagen destacada */}
          <div className="form-group">
            <label className="form-label">
              Imagen destacada
            </label>
            <div className="image-upload-row">
              <label className="btn btn-outline-upload">
                <IconUpload size={16} />
                <span>Subir imagen</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomImageUpload}
                  style={{ display: 'none' }}
                />
              </label>

              <button
                type="button"
                className="btn btn-preset-toggle"
                onClick={() => setShowImagePicker(!showImagePicker)}
              >
                {showImagePicker ? 'Ocultar sugerencias' : 'Elegir ilustración'}
              </button>

              {imageUrl && (
                <div className="image-preview-thumbnail" title="Vista previa">
                  <img src={imageUrl} alt="Vista previa" />
                </div>
              )}
            </div>

            {/* Selector desplegable de imágenes predefinidas */}
            {showImagePicker && (
              <div className="preset-images-drawer">
                <div className="preset-picker-title">Imágenes sugeridas sobre convivencia y ciberseguridad:</div>
                <div className="preset-images-grid">
                  {PRESET_IMAGES.map((preset, idx) => (
                    <div
                      key={idx}
                      className={`preset-thumb-card ${imageUrl === preset.url ? 'selected' : ''}`}
                      onClick={() => {
                        setImageUrl(preset.url);
                        setShowImagePicker(false);
                      }}
                    >
                      <img src={preset.url} alt={preset.name} />
                      <span>{preset.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Campo Resumen breve (opcional para tarjetas) */}
        <div className="form-group mb-4">
          <label className="form-label" htmlFor="article-summary">
            Resumen breve <span className="text-muted">(visible en la tarjeta de inicio)</span>
          </label>
          <input
            id="article-summary"
            type="text"
            className="form-control"
            placeholder="Breve resumen de 1 a 2 oraciones..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
        </div>

        {/* Campo Contenido */}
        <div className="form-group mb-5">
          <label className="form-label" htmlFor="article-content">
            Contenido
          </label>
          <textarea
            id="article-content"
            rows={12}
            className={`form-control form-textarea ${errors.content ? 'is-invalid' : ''}`}
            placeholder="Escribe el contenido del artículo..."
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) setErrors((prev) => ({ ...prev, content: null }));
            }}
          />
          {errors.content && <span className="field-error-text">{errors.content}</span>}
          <div className="textarea-hint">
            💡 Puedes usar <code>### Subtítulo</code> para secciones y <code>- ítem</code> para listas con viñetas.
          </div>
        </div>

        {/* Fila de botones de acción - Exacta de la Página 4 */}
        <div className="form-actions-row">
          <div className="primary-actions-group">
            <button
              type="button"
              className="btn btn-publish"
              onClick={() => handleAction('Publicado')}
            >
              Publicar
            </button>

            <button
              type="button"
              className="btn btn-draft"
              onClick={() => handleAction('Borrador')}
            >
              Guardar borrador
            </button>

            {isEditing && (
              <button
                type="button"
                className="btn btn-delete-form"
                onClick={() => onDeleteRequest(initialData)}
              >
                Eliminar
              </button>
            )}
          </div>

          <div className="secondary-actions-group">
            <button
              type="button"
              className="btn btn-cancel-form"
              onClick={onCancel}
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

