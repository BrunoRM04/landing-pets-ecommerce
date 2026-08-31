// Configuración de PM2 para el endpoint de mail de SSG Pets.
// Uso: pm2 start ecosystem.config.js
//
// IMPORTANTE: la contraseña del correo NO va acá ni en el código.
// Se carga en tiempo de ejecución desde un archivo .env (no versionado,
// mismo directorio que enviar-mail.js) vía la librería "dotenv".
// Ver instrucciones de despliegue para crear ese .env.
module.exports = {
  apps: [
    {
      name: 'ssg-pets-mail',
      script: 'enviar-mail.js',
      cwd: __dirname,
      env: {
        PORT: 3001,
      },
    },
  ],
};
