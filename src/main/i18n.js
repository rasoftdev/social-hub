'use strict';

const STRINGS = {
  es: {
    'image.copy': 'Copiar imagen',
    'image.save': 'Guardar imagen como…',
    unread: '{n} sin leer',
    'tray.open': 'Abrir Social Hub',
    'tray.quit': 'Salir',
    'tray.hint': 'Social Hub sigue abierto en la bandeja y te avisará de nuevas notificaciones.'
  },
  en: {
    'image.copy': 'Copy image',
    'image.save': 'Save image as…',
    unread: '{n} unread',
    'tray.open': 'Open Social Hub',
    'tray.quit': 'Quit',
    'tray.hint': 'Social Hub is still running in the tray and will keep notifying you.'
  }
};

function mt(lang, key, vars) {
  const s = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.es[key] || key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}

module.exports = { mt };
