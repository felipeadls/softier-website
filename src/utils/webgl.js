let cache = null;

/** Verifica (uma vez) se o navegador consegue criar um contexto WebGL. */
export function suportaWebGL() {
  if (cache !== null) return cache;
  try {
    const canvas = document.createElement('canvas');
    cache = Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    cache = false;
  }
  return cache;
}
