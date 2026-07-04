import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Campus Coordinator AI heading', () => {
  render(<App />);
  const heading = screen.getByText(/Coordinate Your Campus, Smarter/i);
  expect(heading).toBeInTheDocument();
});
