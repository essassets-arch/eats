import 'react';

declare module 'react' {
  interface HTMLAttributes<T> {
    'fade-up'?: string;
    'scale-up'?: string;
    'slide-up'?: string;
    'slide-up-fast'?: string;
    'slide-in-right'?: string;
    'scale-bounce'?: string;
    'blur-in'?: string;
    'words-slide-up'?: string;
    'text-split'?: string;
    'page-load'?: string;
    'page-load-delay'?: string;
    'word-stagger'?: string;
    'from-scale'?: string;
    'from-y'?: string;
    'bounce-from'?: string;
    'child-selector'?: string;
    scroll?: string;
    delay?: string;
    duration?: string;
    stagger?: string;
    ease?: string;
    start?: string;
    distance?: string;
    blur?: string;
  }
}
