import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import ContentPanel from './ContentPanel';
import { sections } from '../../content';

const at = (label) => sections.findIndex((s) => s.label === label);

test('shows the selected section and its neighbours', () => {
  const onNavigate = vi.fn();
  const index = at('Skills');
  render(<ContentPanel index={index} onClose={() => {}} onNavigate={onNavigate} />);
  expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();

  const next = index + 1;
  const prev = index - 1;
  fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${sections[next].label}`) }));
  expect(onNavigate).toHaveBeenCalledWith(next, 'next');
  fireEvent.click(screen.getByRole('button', { name: new RegExp(`${sections[prev].label}$`) }));
  expect(onNavigate).toHaveBeenCalledWith(prev, 'prev');
});

test('stops at the ends and closes with Back or Escape', () => {
  const onClose = vi.fn();
  const onNavigate = vi.fn();
  render(<ContentPanel index={0} onClose={onClose} onNavigate={onNavigate} />);

  // The first section has nothing before it
  fireEvent.keyDown(window, { key: 'ArrowLeft' });
  expect(onNavigate).not.toHaveBeenCalled();
  expect(document.querySelector('.panel__nav-prev')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'Back' }));
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(onClose).toHaveBeenCalledTimes(2);
});

test('lists both degrees in Education', () => {
  render(<ContentPanel index={at('Education')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByText('Michigan State University')).toBeInTheDocument();
  expect(screen.getByText('Northern Michigan University')).toBeInTheDocument();
  expect(screen.getByText('Expected May 2028')).toBeInTheDocument();
});

test('shows honors and relevant coursework in Education', () => {
  render(<ContentPanel index={at('Education')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('list', { name: 'Honors' })).toHaveTextContent('Dean’s List');
  expect(screen.getByText(/Parallel and Distributed Processing/)).toBeInTheDocument();
});

test('slides in from the side when moving between sections', () => {
  render(<ContentPanel index={2} entrance="next" onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('dialog')).toHaveClass('panel--next');
});

test('shows the merge sort visualizer in the merge sort section', () => {
  render(<ContentPanel index={at('Merge Sort')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('figure', { name: 'Parallel merge sort visualizer' })).toBeInTheDocument();
  expect(screen.getByText(/last merge of the two halves runs on one thread/)).toBeInTheDocument();
});

test('opens as a dialog with focus on the section heading', () => {
  render(<ContentPanel index={at('Skills')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('dialog', { name: 'Skills' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Skills' })).toHaveFocus();
});

test('keeps focus on the arrow used to move between sections', () => {
  render(<ContentPanel index={at('Skills')} entrance="next" onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('button', { name: /^Education/ })).toHaveFocus();
});

test('Tab cycles inside the open section', () => {
  render(<ContentPanel index={0} onClose={() => {}} onNavigate={() => {}} />);
  const buttons = screen.getAllByRole('button');
  buttons[buttons.length - 1].focus();
  fireEvent.keyDown(window, { key: 'Tab' });
  expect(screen.getByRole('button', { name: 'Back' })).toHaveFocus();
  fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
  expect(buttons[buttons.length - 1]).toHaveFocus();
});

test('lists work history under Experience', () => {
  render(<ContentPanel index={at('Experience')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByText('Shumaker Technology Group')).toBeInTheDocument();
  expect(screen.getByText(/Web Development Intern/)).toBeInTheDocument();
  // Getz's details live in Web Apps; Experience links there instead of repeating them
  expect(screen.queryByText(/inventory app for moving stock/)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /See the Shopify extensions/ }))
    .toHaveAttribute('href', '#shopify-extensions');
});

test('lists what each job involved and its stack', () => {
  render(<ContentPanel index={at('Experience')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByText(/WordPress sites from Figma designs/)).toBeInTheDocument();
  expect(screen.getAllByRole('list', { name: 'Tech stack' })).toHaveLength(3);
  expect(screen.getByText(/ROS 2 for autonomous racing/)).toBeInTheDocument();
});

test('groups every web app under Web Apps', () => {
  render(<ContentPanel index={at('Web Apps')} onClose={() => {}} onNavigate={() => {}} />);
  const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
  expect(names).toEqual(['Northern Oasis Camping', 'Custom Shopify Extensions', 'Top Ledger', 'Bracelet Studio']);
  const labels = sections.map((s) => s.label);
  ['React Project', 'TypeScript Project', 'Python Project'].forEach((old) => expect(labels).not.toContain(old));
});

test('gives each web app its own stack and links', () => {
  render(<ContentPanel index={at('Web Apps')} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.getByRole('list', { name: 'Northern Oasis Camping tech stack' })).toHaveTextContent('Stripe');
  expect(screen.getByRole('list', { name: 'Top Ledger tech stack' })).toHaveTextContent('Supabase');
  expect(screen.getByRole('list', { name: 'Bracelet Studio tech stack' })).toHaveTextContent('Flask');
  expect(screen.getByRole('list', { name: 'Custom Shopify Extensions tech stack' })).toHaveTextContent('Shopify GraphQL');
  expect(screen.getByText(/Swap out just one color/)).toBeInTheDocument();

  expect(screen.getAllByRole('link', { name: /See the code on GitHub/ }).map((a) => a.getAttribute('href')))
    .toEqual(['https://github.com/niclindb/Getzs-apps', 'https://github.com/niclindb/TopLedger']);
  expect(screen.getByRole('link', { name: /Try the live site\s+for Northern Oasis Camping/ }))
    .toHaveAttribute('href', 'https://northernoasis-sigma.vercel.app');
  const live = screen.getByRole('link', { name: /Try the live site\s+for Bracelet Studio/ });
  expect(live).toHaveAttribute('href', 'https://bracelet-color-studio.vercel.app');
  expect(live).toHaveAttribute('target', '_blank');
  expect(live).toHaveAttribute('rel', expect.stringContaining('noopener'));
});

test('a link to one app scrolls to it and marks it', () => {
  const scrolled = vi.fn();
  Element.prototype.scrollIntoView = scrolled;
  render(
    <ContentPanel index={at('Web Apps')} linkedProject="bracelet-studio" onClose={() => {}} onNavigate={() => {}} />
  );
  const heading = screen.getByRole('heading', { name: 'Bracelet Studio' });
  expect(heading).toHaveFocus();
  expect(heading.closest('li')).toHaveClass('card__project--linked');
  expect(scrolled).toHaveBeenCalled();
  delete Element.prototype.scrollIntoView;
});

test('ends every section with a way to get in touch', () => {
  render(<ContentPanel index={at('Skills')} onClose={() => {}} onNavigate={() => {}} />);
  const contact = screen.getByRole('complementary', { name: 'Get in touch' });
  expect(contact).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', expect.stringMatching(/Resume\.pdf$/));
  // Email me opens the same panel as the header: the address, Copy, and a mail-app link
  fireEvent.click(screen.getByRole('button', { name: 'Email me' }));
  expect(screen.getByText('nicklindberg0@gmail.com')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open in mail app' })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
});

test('links between projects replace the address, so Back still goes home', () => {
  window.history.replaceState(null, '', '/#web-apps');
  const start = window.history.length;
  const onHash = vi.fn();
  window.addEventListener('hashchange', onHash);
  Element.prototype.scrollIntoView = vi.fn();

  render(<ContentPanel index={at('Web Apps')} onClose={() => {}} onNavigate={() => {}} />);
  const jump = screen.getByRole('navigation', { name: 'Projects in this section' });
  fireEvent.click(jump.querySelector('a[href="#top-ledger"]'));
  expect(window.location.hash).toBe('#top-ledger');
  expect(window.history.length).toBe(start);
  // Same section: scrolls there without reopening it
  expect(onHash).not.toHaveBeenCalled();
  window.removeEventListener('hashchange', onHash);
});

test('a link to another section opens it without a new history entry', () => {
  window.history.replaceState(null, '', '/#experience');
  const start = window.history.length;
  const onHash = vi.fn();
  window.addEventListener('hashchange', onHash);

  render(<ContentPanel index={at('Experience')} onClose={() => {}} onNavigate={() => {}} />);
  fireEvent.click(screen.getByRole('link', { name: /See the Shopify extensions/ }));
  expect(window.location.hash).toBe('#shopify-extensions');
  expect(window.history.length).toBe(start);
  expect(onHash).toHaveBeenCalledTimes(1);
  window.removeEventListener('hashchange', onHash);
});
