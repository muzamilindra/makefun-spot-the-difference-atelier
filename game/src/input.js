// Mouse and keyboard input: pointer clicks mapped to canvas space, hotkeys for every action.
import { CANVAS } from './config.js';

export function createInput(canvas, handlers) {
  const toCanvas = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const sx = rect.width > 0 ? CANVAS.width / rect.width : 1;
    const sy = rect.height > 0 ? CANVAS.height / rect.height : 1;
    return { x: (clientX - rect.left) * sx, y: (clientY - rect.top) * sy };
  };

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    if (handlers.onUnlock) handlers.onUnlock();
    const pt = toCanvas(event.clientX, event.clientY);
    handlers.onPoint(pt.x, pt.y);
  };

  const onPointerMove = (event) => {
    const pt = toCanvas(event.clientX, event.clientY);
    canvas.style.cursor = handlers.onHover && handlers.onHover(pt.x, pt.y) ? 'pointer' : 'default';
  };

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;
    const lower = key.length === 1 ? key.toLowerCase() : key;
    if (lower === 'Tab' || lower === 'ArrowLeft' || lower === 'ArrowRight' || lower === ' ') {
      event.preventDefault();
    }
    if (handlers.onUnlock) handlers.onUnlock();
    handlers.onKey(lower, event);
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  window.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    destroy() {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}
