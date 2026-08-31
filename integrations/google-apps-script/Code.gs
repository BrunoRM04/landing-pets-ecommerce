const DESTINATARIO = 'atencionalcliente@ssg-assistance.uy';

function doGet() {
  return respuesta({ success: true, message: 'Endpoint activo.' });
}

function doPost(e) {
  try {
    const datos = leerDatos(e);
    if (!datos || !datos.Email) {
      return respuesta({ success: false, message: 'Faltan datos del formulario.' });
    }

    const email = String(datos.Email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return respuesta({ success: false, message: 'El email no es válido.' });
    }

    const plan = datos['Plan elegido'] || 'Sin plan';
    const asunto = 'Nueva afiliación - ' + plan;
    const filas = Object.keys(datos)
      .filter(clave => clave !== 'subject' && clave !== 'replyto')
      .map(clave => '<tr><th style="padding:8px;border:1px solid #ddd;text-align:left">' + escapar(clave) + '</th><td style="padding:8px;border:1px solid #ddd">' + escapar(datos[clave]).replace(/\n/g, '<br>') + '</td></tr>')
      .join('');
    const texto = Object.keys(datos)
      .filter(clave => clave !== 'subject' && clave !== 'replyto')
      .map(clave => clave + ': ' + datos[clave])
      .join('\n');

    MailApp.sendEmail({
      to: DESTINATARIO,
      replyTo: email,
      subject: asunto,
      htmlBody: '<h2>Nueva solicitud de afiliación</h2><table style="border-collapse:collapse;width:100%">' + filas + '</table>',
      body: texto,
      name: 'SSG Salud Vital Pets'
    });

    return respuesta({ success: true });
  } catch (error) {
    console.error(error);
    return respuesta({ success: false, message: 'No se pudo enviar el correo.' });
  }
}

function leerDatos(e) {
  if (!e) return null;
  if (e.postData && e.postData.contents) {
    try {
      const json = JSON.parse(e.postData.contents);
      if (json && typeof json === 'object') return json;
    } catch (error) {
      // Si no es JSON, se intenta leer el formulario tradicional.
    }
  }
  if (!e.parameter) return null;
  const datos = {};
  Object.keys(e.parameter).forEach(clave => {
    datos[clave] = String(e.parameter[clave] || '');
  });
  return datos;
}

function escapar(valor) {
  return String(valor || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function respuesta(datos) {
  return ContentService
    .createTextOutput(JSON.stringify(datos))
    .setMimeType(ContentService.MimeType.JSON);
}
