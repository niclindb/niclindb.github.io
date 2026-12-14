import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Home from './Home';
import { sections } from '../../content';

const homes = Array.from({ length: sections.length }, (_, i) => ({ x: 100 + i * 200, y: 300, radius: 80 }));

test('says who Nick is in one line', () => {
  render(<Home homes={homes} onSelect={() => {}} />);
  expect(screen.getByText(/CS master’s student/)).toBeInTheDocument();
});

test('lists every section with its fact, and opens it from its bubble', () => {
  const onSelect = vi.fn();
  render(<Home homes={homes} onSelect={onSelect} />);
  expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
  expect(screen.getAllByRole('button')).toHaveLength(sections.length);
  sections.forEach((section) => expect(screen.getByText(section.fact)).toBeInTheDocument());

  const skills = sections.findIndex((s) => s.label === 'Skills');
  fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${sections[skills].label}`) }));
  expect(onSelect).toHaveBeenCalledWith(skills, homes[skills]);
});

test('marks the row of the bubble under the pointer', () => {
  render(<Home homes={homes} onSelect={() => {}} activeIndex={3} />);
  expect(screen.getAllByRole('button')[3]).toHaveClass('is-active');
  expect(screen.getAllByRole('button')[0]).not.toHaveClass('is-active');
});

test('reports the row being pointed at or focused, so its bubble lifts', () => {
  const onRowHover = vi.fn();
  render(<Home homes={homes} onSelect={() => {}} onRowHover={onRowHover} />);
  const row = screen.getAllByRole('button')[1];
  fireEvent.focus(row);
  expect(onRowHover).toHaveBeenLastCalledWith(1);
  fireEvent.blur(row);
  expect(onRowHover).toHaveBeenLastCalledWith(null);
});

test('returns focus to the row of the section that was open', () => {
  render(<Home homes={homes} onSelect={() => {}} restoreFocusTo={2} />);
  expect(screen.getAllByRole('button')[2]).toHaveFocus();
});

test('steps out of the way while a section is open', () => {
  const { container } = render(<Home homes={homes} onSelect={() => {}} away />);
  expect(container.firstChild).toHaveClass('home--away');
  expect(container.firstChild).toHaveAttribute('inert');
});
