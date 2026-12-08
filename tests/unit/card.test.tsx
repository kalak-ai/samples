import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/products';

afterEach(cleanup);

describe('the product card', () => {
  it('shows the title, the image and the price', () => {
    render(<ProductCard product={products[0]} />);
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Ceramic Mug');
    const image = screen.getByRole('img');
    expect(image.getAttribute('src')).toBe('/images/ceramic-mug.svg');
    expect(image.getAttribute('alt')).toBe('Ceramic Mug');
    expect(screen.getByText('$18')).toBeTruthy();
  });

  it('opens its detail on the same page when "More" is pressed, and closes it again', () => {
    render(<ProductCard product={products[0]} />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(more.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByText('Handmade in small batches.')).toBeNull();
    fireEvent.click(more);
    expect(more.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Handmade in small batches.')).toBeTruthy();
    fireEvent.click(more);
    expect(screen.queryByText('Handmade in small batches.')).toBeNull();
  });

  it('links to its detail page', () => {
    render(<ProductCard product={products[2]} />);
    const link = screen.getByRole('link', { name: 'View details' });
    expect(link.getAttribute('href')).toBe('/products/oak-cutting-board');
  });
});

describe('the product data', () => {
  it('holds the four products shared by every sample app, in order', () => {
    expect(products.map((p) => [p.slug, p.title, p.price])).toEqual([
      ['ceramic-mug', 'Ceramic Mug', 18],
      ['linen-apron', 'Linen Apron', 32],
      ['oak-cutting-board', 'Oak Cutting Board', 45],
      ['copper-kettle', 'Copper Kettle', 60],
    ]);
  });
});
