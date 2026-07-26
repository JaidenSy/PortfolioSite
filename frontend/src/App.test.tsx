import { render, screen } from '@testing-library/react';
import App from './App.tsx';
import { hero, site } from './content.ts';

test('renders the headline and a way to get in touch', () => {
  render(<App />);
  expect(screen.getByText(hero.headline)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: site.email })).toHaveAttribute(
    'href',
    `mailto:${site.email}`
  );
});
