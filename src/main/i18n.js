'use strict';

const STRINGS = {
  es: {
    'image.copy': 'Copiar imagen',
    'image.save': 'Guardar imagen como…',
    unread: '{n} sin leer',
    'update.message': 'Social Hub {version} está listo para instalarse.',
    'update.detail': 'Si eliges más tarde, se instalará al salir de la aplicación.',
    'update.restart': 'Reiniciar ahora',
    'update.later': 'Más tarde',
    'tray.open': 'Abrir Social Hub',
    'tray.quit': 'Salir',
    'tray.hint': 'Social Hub sigue abierto en la bandeja y te avisará de nuevas notificaciones.',
    'permission.message': '{site} quiere usar: {what}',
    'permission.detail': 'Cuenta: {account}. La respuesta se recuerda hasta cerrar Social Hub.',
    'permission.allow': 'Permitir',
    'permission.deny': 'Bloquear',
    'permission.camera': 'cámara',
    'permission.microphone': 'micrófono',
    'permission.location': 'ubicación'
  },
  en: {
    'image.copy': 'Copy image',
    'image.save': 'Save image as…',
    unread: '{n} unread',
    'update.message': 'Social Hub {version} is ready to install.',
    'update.detail': 'If you choose later, it installs when you quit the app.',
    'update.restart': 'Restart now',
    'update.later': 'Later',
    'tray.open': 'Open Social Hub',
    'tray.quit': 'Quit',
    'tray.hint': 'Social Hub is still running in the tray and will keep notifying you.',
    'permission.message': '{site} wants to use: {what}',
    'permission.detail': 'Account: {account}. Your answer is remembered until Social Hub closes.',
    'permission.allow': 'Allow',
    'permission.deny': 'Block',
    'permission.camera': 'camera',
    'permission.microphone': 'microphone',
    'permission.location': 'location'
  }
};

function mt(lang, key, vars) {
  const s = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.es[key] || key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}

module.exports = { mt };
