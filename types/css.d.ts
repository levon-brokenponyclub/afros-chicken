import 'react';

// Allow CSS custom properties (--i, --d…) in style props
declare module 'react' {
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
