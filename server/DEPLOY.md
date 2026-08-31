# Despliegue del endpoint de mail — SSG Pets

Este endpoint recibe el POST del formulario de la landing (Firebase Hosting)
y manda el mail por el SMTP de Ferozo a `atencionalcliente@ssg-assistance.uy`,
antes de que el navegador redirija a Handy.

Dominio elegido: **pets.ssg-assistance.uy**
VPS: el mismo donde corren `discord-tickets-bot` y `fusionar-bot` (PM2).

## 1. DNS (en el panel de Ferozo, donde administrás ssg-assistance.uy)

Crear un registro:

```
Tipo: A
Nombre: pets
Valor: <IP pública del VPS>
TTL: por defecto
```

Confirmá la propagación con:
```bash
dig +short pets.ssg-assistance.uy
```
(tiene que devolver la IP del VPS; puede tardar unos minutos)

## 2. Subir el código al VPS

```bash
mkdir -p /opt/ssg-pets-mail
# subir enviar-mail.js, package.json, ecosystem.config.js a esa carpeta
cd /opt/ssg-pets-mail
npm install
```

## 3. Contraseña del correo (nunca en el código)

```bash
cd /opt/ssg-pets-mail
cat > .env <<'EOF'
SMTP_PASSWORD=la-contraseña-real-del-correo
EOF
chmod 600 .env
```

## 4. Levantar con PM2

```bash
cd /opt/ssg-pets-mail
pm2 start ecosystem.config.js
pm2 save            # para que sobreviva a un reboot del VPS
```

Verificá que quedó en la lista junto a los otros bots:
```bash
pm2 list
```

Debería verse un tercer proceso `ssg-pets-mail` además de
`discord-tickets-bot` y `fusionar-bot`.

## 5. Nginx como reverse proxy + HTTPS (Certbot)

Instalar si no está:
```bash
apt install -y nginx certbot python3-certbot-nginx
```

Crear `/etc/nginx/sites-available/pets.ssg-assistance.uy`:

```nginx
server {
    listen 80;
    server_name pets.ssg-assistance.uy;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Activar y pedir el certificado SSL:
```bash
ln -s /etc/nginx/sites-available/pets.ssg-assistance.uy /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
certbot --nginx -d pets.ssg-assistance.uy
```

Certbot va a modificar el vhost para forzar HTTPS y renovar el certificado
automáticamente (revisa el timer con `systemctl list-timers | grep certbot`).

## 6. Probar el endpoint de punta a punta

```bash
curl -i -X POST https://pets.ssg-assistance.uy/enviar-mail \
  -H "Content-Type: application/json" \
  -H "Origin: https://ssg-pets-landing.web.app" \
  -d '{"Nombre y apellido":"Prueba Deploy","Email":"prueba@example.com","subject":"Test endpoint","replyto":"prueba@example.com"}'
```

Debería responder `{"success":true}` y llegar el mail a
`atencionalcliente@ssg-assistance.uy`.

## 7. Publicar la landing con el nuevo endpoint

El código fuente ya fue actualizado en `src/script.js`
(`EMAIL_ENDPOINT = 'https://pets.ssg-assistance.uy/enviar-mail'`,
ya no manda `access_key`/`from_name` de Web3Forms).

Para que el cambio salga a producción en Firebase Hosting:
```bash
node publicar.js
```
(esto copia `src/` → `public/`, versiona los assets y hace
`firebase deploy --only hosting` automáticamente — no editar `public/script.js`
a mano, se regenera solo).

## 8. Probar el flujo real

Completar el formulario en la landing publicada, tocar
"Continuar al pago" y confirmar que:
- Llega el mail a atencionalcliente@ssg-assistance.uy
- El navegador redirige a Handy con normalidad después

## Notas de seguridad

- El endpoint valida `Origin` contra una lista blanca (solo tu landing
  de Firebase puede llamarlo) — así nadie más puede usar tu servidor
  para mandar mails arbitrarios.
- La contraseña del correo vive solo en `.env` en el VPS, nunca en
  git ni en el código fuente del repo.
- Si en algún momento el volumen de spam/abuso se vuelve un problema,
  se puede sumar rate-limiting (ej. `express-rate-limit`) sin tocar
  el resto — no hace falta ahora para un volumen normal de formularios.
