import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

function createMatchMedia(matchesReduce = false) {
  return (query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? matchesReduce : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  });
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn(createMatchMedia(false)),
});

Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
});

Object.defineProperty(Element.prototype, 'scrollIntoView', {
  writable: true,
  value: vi.fn(),
});

class MockIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

class MockResizeObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
});

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: MockResizeObserver,
});

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  writable: true,
  value: vi.fn(() => ({
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
  })),
});

vi.mock('./lib/gsap', () => {
  const animation = {
    kill: vi.fn(),
  };

  return {
    gsap: {
      context: (callback: () => void) => {
        callback();
        return {
          revert: vi.fn(),
        };
      },
      from: vi.fn(() => animation),
      to: vi.fn(() => animation),
      matchMedia: () => ({
        add: (_conditions: unknown, callback: (context: { conditions: { desktop: boolean } }) => void | (() => void)) =>
          callback({ conditions: { desktop: false } }),
        revert: vi.fn(),
      }),
    },
    ScrollTrigger: {
      create: vi.fn(() => animation),
    },
  };
});

export { createMatchMedia };
