

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';


bootstrapApplication(App, appConfig)
  .then(() => {
    console.log('%c🕷️ Aplicación Portafolio Spider-Verse Iniciada Correctamente!', 'color:#ffd966; font-size:16px; font-weight:bold;');
    
    
    const body = document.body;
    body.style.opacity = '0';
    body.style.transition = 'opacity 1.2s ease';
    requestAnimationFrame(() => {
      body.style.opacity = '1';
    });
  })
  .catch((err) => {
    console.error('%c❌ Error al iniciar la aplicación:', 'color:red; font-weight:bold;', err);
  });
