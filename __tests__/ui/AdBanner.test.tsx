import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { AdBanner } from '../../src/ui/components/AdBanner';

describe('AdBanner Component (Ads Disabled)', () => {
  it('renders nothing while ads are removed from the build', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer | null = null;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<AdBanner />);
    });

    expect(renderer!.toJSON()).toBeNull();
  });

  it('renders nothing even when a custom label is provided', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer | null = null;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<AdBanner label="ANUNCIO" />);
    });

    expect(renderer!.toJSON()).toBeNull();
  });
});
