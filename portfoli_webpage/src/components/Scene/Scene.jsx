import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import BubbleGroup from '../bubbles/bubbleGroup'
import AmbientBubbles from '../bubbles/AmbientBubbles'
import LookAround from './LookAround'

// Phones have dense screens but weak GPUs, and the glassy bubbles are
// costly per pixel, so they render at up to 1.5x instead of 2x
const DPR = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches
  ? [1, 1.5]
  : [1, 2];

// How long to wait for a lost GPU context to come back
const RESTORE_WAIT_MS = 3000;

// The 3D bubble scene. It's loaded in its own chunk so the header and
// page text show before three.js has downloaded. paused stops drawing
// frames while an open section covers it.
export default function Scene({ paused = false, onContextLost, ...props }) {
  return (
    // Hidden from screen readers: the homepage index offers the same
    // choices as real buttons
    // A narrow fov keeps the bubbles round at the edges of the screen
    <Canvas
      camera={{ fov: 35, position: [0, 0, 14] }}
      dpr={DPR}
      frameloop={paused ? 'demand' : 'always'}
      aria-hidden="true"
      // If the browser takes the GPU context away (it does on phones short of
      // memory, or when the GPU resets), three.js asks for it back. Wait a
      // moment for it to return; only if it doesn't are the bubbles gone for
      // good, and the plain page takes over.
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        let giveUp;
        canvas.addEventListener('webglcontextlost', () => {
          clearTimeout(giveUp);
          giveUp = setTimeout(() => onContextLost?.(), RESTORE_WAIT_MS);
        });
        canvas.addEventListener('webglcontextrestored', () => {
          clearTimeout(giveUp);
        });
      }}
    >
      <ambientLight intensity={0.3} />
      <AmbientBubbles />
      <BubbleGroup {...props} />
      <LookAround disabled={props.selectedBubble != null} paused={paused} />
      {/* Same sky as drei's "dawn" preset, served from this site instead of a CDN */}
      <Environment files={`${import.meta.env.BASE_URL}dawn.hdr`} background blur={0.5} />
    </Canvas>
  );
}
