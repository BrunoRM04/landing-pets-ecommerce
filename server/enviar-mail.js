/**
 * Endpoint Express que recibe los datos del formulario de contratación
 * (landing SSG Pets, Firebase Hosting) y los envía por mail
 * usando el SMTP de Ferozo (c2212028.ferozo.com).
 *
 * Instalación en el servidor:
 *   npm install express nodemailer cors
 *
 * Variables de entorno esperadas (no hardcodear la clave en el código):
 *   SMTP_PASSWORD=xxxxxxxx
 *
 * Ejecutar, por ejemplo detrás de PM2:
 *   SMTP_PASSWORD=xxxx pm2 start enviar-mail.js --name ssg-pets-mail
 *
 * Si ya tenés un servidor Express corriendo con otras rutas, en vez de
 * levantar uno nuevo, copiá el bloque marcado "RUTA" dentro de tu app
 * existente y reusá tu configuración de CORS/puerto.
 */

require('dotenv').config(); // Carga SMTP_PASSWORD desde el archivo .env (no versionado).
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());

// ---------------------------------------------------------------
// CONFIGURACIÓN — ajustar antes de desplegar
// ---------------------------------------------------------------

// Dominios desde los que se permite llamar a este endpoint (tu sitio en Firebase Hosting).
// Si más adelante conectás un dominio propio a Firebase Hosting, agregalo acá también.
const ORIGENES_PERMITIDOS = [
  'https://ssg-pets-landing.web.app',
  'https://ssg-pets-landing.firebaseapp.com',
];

app.use(cors({
  origin(origin, callback) {
    if (!origin || ORIGENES_PERMITIDOS.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Origen no permitido'));
    }
  },
}));

const SMTP_HOST = 'c2212028.ferozo.com';
const SMTP_PORT = 465;
const SMTP_USER = 'atencionalcliente@ssg-assistance.uy';
const SMTP_PASS = process.env.SMTP_PASSWORD || '';
const SMTP_TO = 'atencionalcliente@ssg-assistance.uy';

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: true, // SSL directo en puerto 465
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

// Campos internos que no deben mostrarse en el cuerpo del mail.
const CAMPOS_INTERNOS = new Set(['access_key', 'subject', 'from_name', 'replyto', 'website']);

function escapeHtml(valor) {
  return String(valor)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------------------------------------------------------------
// RUTA
// ---------------------------------------------------------------
app.post('/enviar-mail', async (req, res) => {
  const datos = req.body;

  if (!datos || typeof datos !== 'object') {
    return res.status(400).json({ success: false, error: 'JSON inválido' });
  }

  // Honeypot simple opcional.
  if (datos.website) {
    return res.json({ success: true });
  }

  const asunto = datos.subject || 'Nueva solicitud de afiliación';
  const replyTo = datos.replyto || datos.Email || undefined;

  let filasHtml = '';
  let filasTexto = '';
  for (const [clave, valor] of Object.entries(datos)) {
    if (CAMPOS_INTERNOS.has(clave)) continue;
    filasHtml += `<tr><td style="padding:4px 8px;font-weight:bold;vertical-align:top;">${escapeHtml(clave)}</td><td style="padding:4px 8px;">${escapeHtml(valor).replace(/\n/g, '<br>')}</td></tr>`;
    filasTexto += `${clave}: ${valor}\n`;
  }

  try {
    await transporter.sendMail({
      from: `"SSG Salud Vital Pets" <${SMTP_USER}>`,
      to: SMTP_TO,
      replyTo,
      subject: asunto,
      html: `<table cellpadding="0" cellspacing="0">${filasHtml}</table>`,
      text: filasTexto,
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error enviando mail SSG Pets:', error);
    res.status(500).json({ success: false, error: 'No se pudo enviar el correo' });
  }
});

// Endpoint liviano para healthcheck (útil para PM2/monitoreo, no imprescindible).
app.get('/enviar-mail/health', (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor de envío de mail escuchando en puerto ${PORT}`);
});
