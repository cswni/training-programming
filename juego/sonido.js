// Sonidos cortos hechos con osciladores: no hay archivos que descargar. Empiezan apagados.
const KEY = 'sonido';
const VOLUME = 0.07;
const TUNES = {
  paso: [[330, 0.08]],
  abrir: [[523, 0.12], [659, 0.12], [784, 0.24]],
  mundo: [[392, 0.14], [523, 0.14], [659, 0.14], [784, 0.14], [1047, 0.4]],
};
let context = null;

export const isSoundOn = () => { try { return localStorage.getItem(KEY) === 'si'; } catch { return false; } };
export const setSound = isOn => { try { localStorage.setItem(KEY, isOn ? 'si' : 'no'); } catch { /* sin almacenamiento */ } };

export function play(name) {
  if (!isSoundOn() || typeof AudioContext === 'undefined') return;
  context ??= new AudioContext();
  context.resume();
  let at = context.currentTime;
  for (const [frequency, seconds] of TUNES[name]) {
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = 'triangle';
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(VOLUME, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + seconds);
    tone.connect(gain).connect(context.destination);
    tone.start(at);
    tone.stop(at + seconds);
    at += seconds * 0.8;
  }
}
