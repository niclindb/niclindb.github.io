import Bubble from './bubble'
import * as THREE from 'three';
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { sections } from '../../content';

// The bubbles sit in one loose cluster, Web Apps largest with the rest
// nestled around it, in the order of sections in content.js. Positions are
// in bubble units (y up); the cluster is scaled to fit the stage, the empty
// box the homepage leaves for it (see Home.css).
// Gaps leave room for the drift and the hover swell.
const SPREAD = 1.12;
const CLUSTER = [
  { x: -0.88, y: 1.19, r: 1.6 }, // Web Apps
  { x: 2.15, y: -1.07, r: 0.95 }, // Experience
  { x: 1.95, y: 1.21, r: 0.9 }, // Skills
  { x: -2.22, y: -1.54, r: 0.88 }, // Education
  { x: -0.03, y: -1.93, r: 1.07 }, // Merge Sort
].map(({ x, y, r }) => ({ x: x * SPREAD, y: y * SPREAD, r }));

const bounds = CLUSTER.reduce(
  (b, { x, y, r }) => ({
    left: Math.min(b.left, x - r),
    right: Math.max(b.right, x + r),
    bottom: Math.min(b.bottom, y - r),
    top: Math.max(b.top, y + r),
  }),
  { left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity }
);
const CLUSTER_W = bounds.right - bounds.left;
const CLUSTER_H = bounds.top - bounds.bottom;
const CLUSTER_CX = (bounds.left + bounds.right) / 2;
const CLUSTER_CY = (bounds.bottom + bounds.top) / 2;

// Room for the drift and the hover swell, so bubbles stay inside the stage
// Big screens have a bigger box, so the cluster fills less of it
const MARGIN = 0.86;
const BIG_MARGIN = 0.76;
const isBig = (screen) =>
  screen.width >= 1200 && screen.height > 780 && screen.width > screen.height;

// stage is the box in screen pixels
function clusterLayout(box, screen, view) {
  const unitsPerPixel = view.width / screen.width;
  const centreX = (box.left + box.width / 2 - screen.width / 2) * unitsPerPixel;
  const centreY = (screen.height / 2 - (box.top + box.height / 2)) * unitsPerPixel;
  const scale = Math.min(
    (box.width * unitsPerPixel) / CLUSTER_W,
    (box.height * unitsPerPixel) / CLUSTER_H
  ) * (isBig(screen) ? BIG_MARGIN : MARGIN);

  return CLUSTER.map(({ x, y, r }) => ({
    position: [centreX + (x - CLUSTER_CX) * scale, centreY + (y - CLUSTER_CY) * scale, 0],
    scale: r * scale,
    // The drift shrinks with the cluster, so small bubbles don't bump
    drift: scale,
  }));
}

export default function BubbleGroup({ onBubbleSelect, onBubbleHover, selectedBubble, returningBubble, focusedBubble, onLayout, stage }) {
  const { size, camera, viewport } = useThree();
  // Wait for the homepage to say where the stage is, so the bubbles are
  // blown up in the right place and at the right size from the start
  const layout = stage ? clusterLayout(stage, size, viewport) : [];

  // Tell the page where each bubble sits on screen, so content can float
  // back to it
  useEffect(() => {
    if (!onLayout || !layout.length) return;
    const toScreen = (v) => ({
      x: ((v.x + 1) / 2) * size.width,
      y: ((1 - v.y) / 2) * size.height,
    });
    onLayout(layout.map(({ position, scale }) => {
      const centre = toScreen(new THREE.Vector3(...position).project(camera));
      const edge = toScreen(new THREE.Vector3(position[0] + scale, position[1], position[2]).project(camera));
      return { ...centre, radius: Math.abs(edge.x - centre.x) };
    }));
    // layout is derived from size
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height, camera, onLayout, stage]);

  return (
    <>
      {layout.map((bubble, index) => (
        <Bubble
          key={index}
          scale={bubble.scale}
          drift={bubble.drift}
          position={bubble.position}
          index={index}
          phase={index * 1.7}
          returning={returningBubble === index}
          focused={focusedBubble === index}
          isSelected={selectedBubble === index}
          isOtherSelected={selectedBubble !== null && selectedBubble !== index}
          onClick={(origin) => onBubbleSelect(index, origin)}
          onHoverChange={(over) => onBubbleHover?.(index, over)}
        >
          {sections[index].label}
        </Bubble>
      ))}
    </>
  )
}
