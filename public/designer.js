import { createCase, calm } from '/case3d.js';
const form = document.querySelector('#designer');
const stage = document.querySelector('[data-stage]');
const canvas = stage.querySelector('canvas');
const model = createCase(canvas, { open: calm ? 1 : 0 });
const link = document.querySelector('#send-design');
const summary = document.querySelector('#design-summary');
const label = (name) => form.querySelector(`input[name="${name}"]:checked`).dataset.label;
const size = (name) => { const el = form.elements[name], v = Number(el.value); return Math.min(Number(el.max), Math.max(Number(el.min), v || Number(el.defaultValue))); };
function update() {
  const [length, width, height] = ['len', 'width', 'height'].map(size);
  const pad = 8;
  const color = form.elements.color.value, interior = form.elements.interior.value, wheels = form.elements.wheels.value === 'yes';
  model?.set({ length: length + pad, width: width + pad, height: height + pad, color, interior, wheels });
  const qty = Math.max(1, Number(form.elements.quantity.value) || 1);
  summary.textContent = `${length} × ${width} × ${height} cm equipment · ${label('color')} · ${label('interior')} · ${wheels ? 'With wheels' : 'No wheels'}`;
  const text = (name) => form.elements[name].value.trim();
  link.href = 'https://wa.me/918087909448?text=' + encodeURIComponent([
    'Hello Raman Flight Case, I designed a case on your website.',
    text('equipment') && 'Equipment: ' + text('equipment'),
    `Equipment size (L x W x H): ${length} x ${width} x ${height} cm`,
    text('weight') && `Weight: ${text('weight')} kg`,
    'Colour: ' + label('color'), 'Interior: ' + label('interior'), 'Wheels: ' + (wheels ? 'Yes' : 'No'), 'Quantity: ' + qty,
    text('city') && 'Delivery city: ' + text('city'), 'Please share the price with the 20% website offer.'
  ].filter(Boolean).join('\n'));
}
form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('click', (event) => {
  const preset = event.target.closest('[data-size]');
  if (!preset) return;
  const [l, w, h] = preset.dataset.size.split(',');
  form.elements.len.value = l; form.elements.width.value = w; form.elements.height.value = h;
  update();
});
update();
if (!model) stage.classList.add('no-3d');
else {
  const lid = document.querySelector('#toggle-lid');
  const setLid = (open) => { model.set({ open: open ? 1 : 0 }, calm); lid.textContent = open ? 'Close case' : 'Open case'; };
  lid.addEventListener('click', () => setLid(model.state.open < .5));
  setTimeout(() => setLid(true), calm ? 0 : 700);
  const auto = document.querySelector('#auto-turn'), hint = document.querySelector('.turn-hint');
  const setTurn = (on) => { model.spin(on ? .75 : 0); auto.setAttribute('aria-pressed', String(on)); auto.textContent = on ? 'Stop' : 'Turn 360°'; };
  hint.hidden = false;
  model.drag(() => { setTurn(false); hint.classList.add('used'); });
  auto.addEventListener('click', () => setTurn(auto.getAttribute('aria-pressed') !== 'true'));
  const step = (by) => { setTurn(false); model.set({ yaw: model.state.yaw + by }, calm); };
  document.querySelector('#turn-left').addEventListener('click', () => step(-.785));
  document.querySelector('#turn-right').addEventListener('click', () => step(.785));
  if (!calm) setTurn(true);
}
