import { describe, expect, it } from 'vitest';

import { shareMetadata } from './share.ts';

const page = { path: '/', title: 'Title', description: 'Description' };

describe('shareMetadata', () => {
  it('uses the general image by default', () => {
    expect(shareMetadata({ ...page, locale: 'en' })).toEqual({
      openGraph: {
        title: 'Title',
        description: 'Description',
        type: 'website',
        siteName: 'ImgAlchemy',
        locale: 'en_US',
        url: '/',
        images: [{ url: '/og/imgalchemy', width: 1200, height: 630, alt: 'Title' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Title',
        description: 'Description',
        images: ['/og/imgalchemy'],
      },
    });
  });

  it('links to the page in its own language, with its own image', () => {
    const { openGraph, twitter } = shareMetadata({
      ...page,
      locale: 'fr',
      path: '/heic-to-jpg',
      image: '/og/heic-to-jpg',
    });
    expect(openGraph).toMatchObject({
      locale: 'fr_FR',
      url: '/fr/heic-to-jpg',
      images: [{ url: '/og/heic-to-jpg' }],
    });
    expect(twitter).toMatchObject({ images: ['/og/heic-to-jpg'] });
  });
});
