// Small inline icons that take the colour of the text around them

export function Arrow({ direction = 'right' }) {
  return (
    <svg className={`icon-arrow${direction === 'left' ? ' icon-arrow--left' : ''}`}
      viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Star({ className = 'icon-star' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 2.2l2.35 4.9 5.35.72-3.9 3.7.97 5.3L10 14.27 5.23 16.82l.97-5.3-3.9-3.7 5.35-.72z"
        fill="currentColor" />
    </svg>
  );
}
