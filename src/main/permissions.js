'use strict';

// Camera, microphone and location are granted only after the user says yes.
const KINDS = { video: 'camera', audio: 'microphone' };

function httpsOrigin(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.origin : null;
  } catch {
    return null;
  }
}

function requestedKinds(permission, details) {
  if (permission === 'geolocation') return ['location'];
  if (permission !== 'media') return [];
  return (details.mediaTypes || []).map((type) => KINDS[type]).filter(Boolean);
}

// ask(origin, kinds) -> Promise<boolean>. Answers last until the app closes.
function applyPermissions(ses, ask) {
  const answers = new Map(); // "origin kind" -> Promise<boolean>, shared by concurrent requests
  const denied = new Set();

  ses.setPermissionRequestHandler((_wc, permission, callback, details) => {
    if (permission === 'notifications') return callback(true);
    const origin = httpsOrigin(details.requestingUrl);
    const kinds = requestedKinds(permission, details);
    if (!origin || !kinds.length) return callback(false);

    const unasked = kinds.filter((kind) => !answers.has(`${origin} ${kind}`));
    if (unasked.length) {
      const answer = ask(origin, unasked).catch((e) => {
        console.error('permission prompt error:', e);
        return false;
      });
      for (const kind of unasked) {
        const key = `${origin} ${kind}`;
        answers.set(key, answer);
        answer.then((ok) => { if (!ok) denied.add(key); });
      }
    }
    Promise.all(kinds.map((kind) => answers.get(`${origin} ${kind}`)))
      .then((results) => callback(results.every(Boolean)));
  });

  // Electron has no "prompt" state here: reporting false before asking makes sites give up.
  ses.setPermissionCheckHandler((_wc, permission, requestingOrigin, details) => {
    if (permission === 'notifications') return true;
    if (permission !== 'media' && permission !== 'geolocation') return false;
    const origin = httpsOrigin(requestingOrigin);
    if (!origin) return false;
    const kinds = requestedKinds(permission, { mediaTypes: [details.mediaType] });
    return !kinds.some((kind) => denied.has(`${origin} ${kind}`));
  });
}

module.exports = { applyPermissions };
