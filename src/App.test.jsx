import { fireEvent } from '@testing-library/react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';

test('renders the ThreadLine website', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(screen.getByRole('heading', { name: /THREADLINE/i })).toBeInTheDocument();
});
test('displays products on the website', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(screen.getByRole('heading', { name: 'Classic White T-Shirt' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Classic Blue Jeans' })).toBeInTheDocument();
});
test('adds a product to the cart', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  const buttons = screen.getAllByText('Add to Cart');
  fireEvent.click(buttons[0]);

  expect(screen.getByRole('link', { name: /Cart \(1\)/i })).toBeInTheDocument();
});