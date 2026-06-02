'use client';

import { useState, useRef } from 'react';
import styles from './task-submission-form.module.css';

export default function TaskSubmissionForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const URL_SCRIPT =
    'https://script.google.com/macros/s/AKfycbxtlxzUoGW90HudjX54ETtnnhbEKAeHKgBOA7_bgqqzugeoC3W3dlHXTep4p24u2xFPzg/exec';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const fileInput = fileInputRef.current;

    if (!fileInput?.files?.[0]) {
      setMessage('⚠️ Selecciona un archivo');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('');

    const archivo = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = async () => {
      try {
        const base64 = (reader.result as string).split(',')[1];
        const data = {
          nombre: formData.get('nombre'),
          curso: formData.get('curso'),
          grado: formData.get('grado'),
          seccion: formData.get('seccion'),
          archivo: base64,
          nombreArchivo: archivo.name,
          tipoArchivo: archivo.type,
        };

        const response = await fetch(URL_SCRIPT, {
          method: 'POST',
          body: JSON.stringify(data),
        });

        const texto = await response.text();
        setLoading(false);
        setMessage('✅ ' + texto);
        setMessageType('success');
        e.currentTarget.reset();
      } catch (error) {
        setLoading(false);
        setMessage('❌ Error al subir la tarea');
        setMessageType('error');
      }
    };

    reader.readAsDataURL(archivo);
  };

  return (
    <>
      <div className={styles.wrapper}>
        {/* LEFT SECTION */}
        <div className={styles.info}>
          <h1>
            Entrega de <span>Tareas</span>
          </h1>
          <p>
            Sube tus trabajos de forma moderna, rápida y segura desde
            cualquier dispositivo 🚀
          </p>
        </div>

        {/* FORM SECTION */}
        <div className={styles.formularioBox}>
          <div className={styles.logo}>
            <i className="fas fa-graduation-cap"></i>
          </div>

          <form id="formulario" onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="nombre">Nombre del estudiante</label>
              <div className={styles.inputBox}>
                <i className="fas fa-user"></i>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  className={styles.input}
                  required
                  placeholder=" "
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="curso">Área</label>
              <div className={styles.inputBox}>
                <i className="fas fa-book"></i>
                <select id="curso" name="curso" className={styles.select} required>
                  <option value="">Seleccione</option>
                  <option>Matemática</option>
                  <option>Educación para el trabajo</option>
                  <option>Comunicación</option>
                  <option>Tutoría</option>
                  <option>Ciencia y Tecnología</option>
                </select>
              </div>
            </div>

            <div className={styles.fila}>
              <div className={styles.formGroup}>
                <label htmlFor="grado">Grado</label>
                <div className={styles.inputBox}>
                  <i className="fas fa-school"></i>
                  <select id="grado" name="grado" className={styles.select} required>
                    <option value="">Seleccione</option>
                    <option>1°</option>
                    <option>2°</option>
                    <option>3°</option>
                    <option>4°</option>
                    <option>5°</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="seccion">Sección</label>
                <div className={styles.inputBox}>
                  <i className="fas fa-layer-group"></i>
                  <select id="seccion" name="seccion" className={styles.select} required>
                    <option value="">Seleccione</option>
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                    <option>D</option>
                    <option>E</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="archivo">Archivo</label>
              <input
                type="file"
                id="archivo"
                className={styles.input}
                ref={fileInputRef}
                required
              />
            </div>

            <button type="submit" className={styles.button} disabled={loading}>
              <i className="fas fa-paper-plane"></i>
              {loading ? 'Enviando...' : 'Enviar tarea'}
            </button>
          </form>

          {message && (
            <p
              id="mensaje"
              className={styles.mensaje}
              style={{
                color: messageType === 'success' ? '#00ffae' : '#ff6b6b',
              }}
            >
              {message}
            </p>
          )}
        </div>
      </div>

      {/* LOADER */}
      <div
        className={`${styles.loaderContainer} ${
          loading ? styles.active : ''
        }`}
      >
        <div className={styles.loaderCircle}></div>
        <div className={styles.loaderContent}>
          <i className="fas fa-cloud-upload-alt"></i>
          <h3>Enviando evidencia...</h3>
          <p>Tu tarea se está subiendo de forma segura 🚀</p>
        </div>
      </div>
    </>
  );
}
