import { ExtrudeGeometry } from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { PATH_FOLHA } from '../../dados/marca';

export const ESCALA = 0.032;
const PROFUNDIDADE = 12;

/**
 * Cria a geometria 3D de uma folha do S a partir do mesmo path da logo.
 * Origem no centro do viewBox (50,50); eixo Y invertido para o espaço 3D.
 */
export function criarGeometriaFolha() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${PATH_FOLHA}"/></svg>`;
  const { paths } = new SVGLoader().parse(svg);
  const formas = paths.flatMap((p) => SVGLoader.createShapes(p));

  const geometria = new ExtrudeGeometry(formas, {
    depth: PROFUNDIDADE,
    curveSegments: 64,
    bevelEnabled: true,
    bevelThickness: 3.5,
    bevelSize: 2.2,
    bevelSegments: 10,
  });
  geometria.translate(-50, -50, -PROFUNDIDADE / 2);
  geometria.rotateX(Math.PI); // SVG tem Y para baixo; girar evita espelhar (mantém as normais corretas)
  geometria.scale(ESCALA, ESCALA, ESCALA);
  geometria.computeVertexNormals();
  return geometria;
}
