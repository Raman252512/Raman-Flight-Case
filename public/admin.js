import { createCase, calm } from '/case3d.js';
const form = document.querySelector('#login-form');
const input = document.querySelector('#password');
const show = document.querySelector('#show-password');
show.hidden = false;
show.addEventListener('click', () => {
  const visible = input.type === 'password';
  input.type = visible ? 'text' : 'password';
  show.textContent = visible ? 'Hide' : 'Show';
  show.setAttribute('aria-pressed', String(visible));
  input.focus();
});
// The case stays locked and turns slowly, then opens when the form is sent.
const stage = document.querySelector('.login-stage');
const model = createCase(stage.querySelector('canvas'), { open: 0, yaw: -.65, pitch: .3 });
if (!model) stage.classList.add('no-3d');
else {
  let sent = false;
  form.addEventListener('submit', () => { sent = true; model.set({ open: 1, yaw: -.5, pitch: .45 }); });
  addEventListener('pageshow', (event) => { if (event.persisted) { sent = false; model.set({ open: 0 }); } });
  if (!calm) {
    const start = performance.now();
    const turn = (now) => {
      if (!sent && !document.hidden) model.set({ yaw: -.65 + Math.sin((now - start) / 2600) * .4, highlight: document.activeElement === input ? 'latch' : '' });
      requestAnimationFrame(turn);
    };
    requestAnimationFrame(turn);
  }
}
