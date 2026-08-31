# SSG Salud Vital Pets

Landing estática en HTML, CSS y JavaScript puro, publicada con Firebase Hosting.

## Estructura

- `src/`: código fuente editable (`index.html`, `styles.css`, `script.js`).
- `src/assets/`: logos e imágenes usadas por la landing.
- `docs/planes/`: PDF comerciales de referencia de cada plan.
- `public/`: salida generada que Firebase publica. No editarla manualmente.
- `publicar.js`: copia `src/` y los recursos a `public/`, versiona CSS/JS y despliega.
- `integrations/google-apps-script/`: endpoint gratuito para enviar los formularios por Google Apps Script.
- `firebase.json`: configuración de Firebase Hosting.

El formulario usa la aplicación web de Google Apps Script configurada en `EMAIL_ENDPOINT` y envía todos los datos a `atencionalcliente@ssg-assistance.uy` mediante un POST HTML compatible con CORS. Para actualizarla o crear otra implementación, seguir [integrations/google-apps-script/README.md](integrations/google-apps-script/README.md).

## Uso local

Para regenerar la salida sin publicar:

```text
node publicar.js --local
firebase serve --only hosting
```

También podés abrir `public/index.html` directamente en un navegador moderno.

## Publicar

```text
node publicar.js
```

Al presionar “Continuar al pago”, la landing envía todos los datos del formulario al endpoint configurado en `src/script.js` y, solo si el envío es exitoso, lleva al plan correspondiente en Handy. La landing no procesa pagos ni guarda datos.

La integración preparada en `integrations/google-apps-script/` permite recibir esos datos y enviarlos a `atencionalcliente@ssg-assistance.uy` mediante Google Apps Script gratuito.

## Fuente comercial

Los beneficios y límites visibles se basan en los tres PDF guardados en `docs/planes/`.
