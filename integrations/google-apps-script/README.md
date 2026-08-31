# Google Apps Script

Endpoint gratuito para recibir el formulario y enviar todos los datos a `atencionalcliente@ssg-assistance.uy`.

## Configuración

1. Abrí `https://script.google.com/` con una cuenta de Google.
2. Creá un proyecto nuevo.
3. Copiá el contenido de `Code.gs` en el editor y guardá.
4. Ejecutá una vez la función `doGet` desde el editor y aceptá los permisos para enviar correos.
5. Elegí **Implementar > Nueva implementación**.
6. Tipo: **Aplicación web**.
7. Ejecutar como: **Yo**.
8. Quién tiene acceso: **Cualquier persona**.
9. Implementá y copiá la URL que termina en `/exec`.

No uses la URL `/dev`; esa solo funciona para el propietario del proyecto.

## Probar

Abrí la URL `/exec` en el navegador. Debe mostrar:

```json
{"success":true,"message":"Endpoint activo."}
```

Después completá el formulario de la web. El endpoint recibe todos los campos y los envía por `MailApp` al destinatario configurado.

## Límites

Google Apps Script tiene cuotas gratuitas diarias de envío. Para una landing con pocas solicitudes suele ser suficiente. El correo se envía desde la cuenta de Google que crea y autoriza el script, pero llega a la casilla de atención indicada.

## Conectar con la web

Cuando tengas la URL `/exec`, reemplazá en `src/script.js` el valor de `EMAIL_ENDPOINT` por esa URL. La web envía el formulario mediante POST HTML a un `iframe` oculto para evitar CORS y luego redirige a Handy.
