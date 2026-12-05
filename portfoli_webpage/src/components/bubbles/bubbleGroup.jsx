import Bubble from './bubble'
import * as THREE from 'three';
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { sections } from '../../content';

// Bubbles sit in a centred grid: one row on wide screens, three columns on
// tablets and two on phones. A wide screen that can't fit the whole row
// splits it into two rows, or three columns if two rows are still too wide.
// The last row is centred when it isn't full, and the grid shrinks when it's
// too tall for the screen.
function gridLayout(aspect, viewWidth, viewHeight, count) {
  // Width of one row of radius-1 bubbles, plus a margin at each edge
  const rowWidth = (n) => n * 2.6 - 0.6 + 1.2;
  let columns = aspect < 0.8 ? 2 : aspect < 1.3 ? 3 : count;
  if (columns === count && rowWidth(count) > viewWidth) {
    columns = rowWidth(Math.ceil(count / 2)) <= viewWidth ? Math.ceil(count / 2) : 3;
  }
  const rows = Math.ceil(count / columns);
  let radius = columns === 2 ? 0.8 : 1;
  let gap = columns === 2 ? 0.4 : 0.6;
  // Leave room for the header above and the intro line below
  const room = viewHeight * (columns === 2 ? 0.68 : 0.72);
  const height = rows * radius * 2 + (rows - 1) * gap;
  if (height > room) {
    radius *= room / height;
    gap *= room / height;
  }
  const step = radius * 2 + gap;
  // The intro under the bubbles is taller than the header above them, so the
  // grid sits a little above the middle of the screen
  const top = ((rows - 1) * step) / 2 + viewHeight * 0.03;

  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns);
    const inRow = Math.min(columns, count - row * columns);
    const col = i % columns;
    return {
      position: [(col - (inRow - 1) / 2) * step, top - row * step, 0],
      scale: radius,
    };
  });
}

export default function BubbleGroup({ onBubbleSelect, selectedBubble, returningBubble, focusedBubble, onLayout }) {
  const { size, camera, viewport } = useThree();
  const layout = gridLayout(size.width / size.height, viewport.width, viewport.height, sections.length);

  // Tell the page where each bubble sits on screen, so content can float
  // back to it
  useEffect(() => {
    if (!onLayout) return;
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
  }, [size.width, size.height, camera, onLayout]);

  return (
    <>
      {layout.map((bubble, index) => (
        <Bubble
          key={index}
          scale={bubble.scale}
          position={bubble.position}
          index={index}
          phase={index * 1.7}
          returning={returningBubble === index}
          focused={focusedBubble === index}
          isSelected={selectedBubble === index}
          isOtherSelected={selectedBubble !== null && selectedBubble !== index}
          onClick={(origin) => onBubbleSelect(index, origin)}
        >
          {sections[index].label}
        </Bubble>
      ))}
    </>
  )
}
