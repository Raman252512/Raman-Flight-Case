import { createCase, calm } from '/case3d.js';
const story = document.querySelector('.case-story');
const canvas = story?.querySelector('canvas');
const model = canvas && createCase(canvas, { open: 0, yaw: -.75, pitch: .3 });
if (!model) story?.classList.add('no-3d');
else {
  const steps = [...story.querySelectorAll('[data-part]')];
  // Each step opens and turns the case a little further.
  const views = { edge: [0, -.75, .3], corner: [.06, -1.05, .36], latch: [.3, -.25, .3], foam: [1, -.45, .62], wheel: [.15, -.7, .06] };
  if (calm) { story.classList.add('still'); model.set({ open: 1, pitch: .45 }, true); }
  else {
    let active = -1, queued = false;
    const update = () => {
      queued = false;
      const mark = innerHeight * (innerWidth < 768 ? .78 : .55);
      let i = 0;
      steps.forEach((s, k) => { if (s.getBoundingClientRect().top < mark) i = k; });
      if (i === active) return;
      active = i;
      steps.forEach((s, k) => s.classList.toggle('active', k === i));
      const [open, yaw, pitch] = views[steps[i].dataset.part];
      model.set({ open, yaw, pitch, highlight: steps[i].dataset.part });
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
