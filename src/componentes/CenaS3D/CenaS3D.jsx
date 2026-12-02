import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import { MathUtils } from 'three';
import { criarGeometriaFolha } from './geometriaS';
import { usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import './CenaS3D.css';

/** As duas folhas do S, girando devagar e inclinando na direção do mouse. */
function SimboloS({ animar }) {
  const grupo = useRef(null);
  const geometria = useMemo(() => criarGeometriaFolha(), []);
  useEffect(() => () => geometria.dispose(), [geometria]);

  useFrame((state, delta) => {
    const g = grupo.current;
    if (!g) return;
    const progressoScroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const alvoY = animar ? state.pointer.x * 0.55 + Math.sin(state.clock.elapsedTime * 0.35) * 0.25 + progressoScroll * 1.6 : -0.35;
    const alvoX = animar ? -state.pointer.y * 0.35 + progressoScroll * 0.4 : 0.15;
    g.rotation.y = MathUtils.damp(g.rotation.y, alvoY, 3, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, alvoX, 3, delta);
  });

  return (
    <Float enabled={animar} speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={grupo} rotation={[0.15, -0.35, 0]}>
        <mesh geometry={geometria} castShadow>
          <meshPhysicalMaterial color="#1c1c1f" roughness={0.28} metalness={0.35} clearcoat={1} clearcoatRoughness={0.15} />
        </mesh>
        <mesh geometry={geometria} rotation={[0, 0, Math.PI]} castShadow>
          <meshPhysicalMaterial color="#7495BF" roughness={0.38} metalness={0.1} clearcoat={0.6} clearcoatRoughness={0.3} sheen={0.4} sheenColor="#D3E0F1" />
        </mesh>
      </group>
    </Float>
  );
}

/** Ambiente de estúdio gerado localmente (sem baixar HDR). */
function Estudio() {
  return (
    <Environment resolution={256}>
      <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={1.5} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer form="rect" intensity={2} color="#D6E3F3" position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer form="ring" intensity={1.2} position={[0, 0, -6]} scale={4} />
    </Environment>
  );
}

export default function CenaS3D() {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(true);
  const reduzido = usePrefereMovimentoReduzido();

  // Pausa a renderização quando o hero sai da tela.
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="cena-s3d">
      <Canvas
        frameloop={visivel ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <Estudio />
        <SimboloS animar={!reduzido} />
        <ContactShadows position={[0, -2.1, 0]} opacity={0.5} scale={8} blur={2.8} far={4} color="#000000" />
      </Canvas>
    </div>
  );
}
