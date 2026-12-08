import { mount, RouterLinkStub } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import Card from '../../src/Card.vue';
import { products } from '../../src/data/products.js';

const mountCard = (product = products[0]) =>
  mount(Card, { props: { product }, global: { stubs: { RouterLink: RouterLinkStub } } });

describe('the product card', () => {
  it('shows the title, the image and the price', () => {
    const card = mountCard();
    expect(card.get('h3').text()).toBe('Ceramic Mug');
    expect(card.get('img').attributes('src')).toBe('/images/ceramic-mug.svg');
    expect(card.get('img').attributes('alt')).toBe('Ceramic Mug');
    expect(card.text()).toContain('$18');
  });

  it('opens its detail on the same page when "More" is pressed, and closes it again', async () => {
    const card = mountCard();
    const more = card.get('button');
    expect(more.text()).toBe('More');
    expect(more.attributes('aria-expanded')).toBe('false');
    expect(card.find('.card__detail').exists()).toBe(false);
    await more.trigger('click');
    expect(more.attributes('aria-expanded')).toBe('true');
    expect(card.get('.card__detail').text()).toBe('Handmade in small batches.');
    await more.trigger('click');
    expect(card.find('.card__detail').exists()).toBe(false);
  });

  it('links to its detail page', () => {
    const link = mountCard(products[2]).getComponent(RouterLinkStub);
    expect(link.props('to')).toBe('/products/oak-cutting-board');
    expect(link.text()).toBe('View details');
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
