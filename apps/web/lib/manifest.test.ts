import { it, expect } from 'vitest';
import manifest from '../app/manifest.ts';
it('registers local multipart image sharing', () => {
  expect(manifest().share_target).toMatchObject({
    method: 'POST',
    action: '/share',
    enctype: 'multipart/form-data',
  });
});
