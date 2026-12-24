/**
 * Test stub for `react-native-svg`.
 *
 * The real package ships untranspiled `src/*.ts(x)` that import React Native
 * internals, which Jest's default `transformIgnorePatterns` will not transform — so
 * pulling it in through `@dloizides/ui-icons` (used by `ui-layout`'s ModalShell close
 * button) blows up with "Cannot use import statement outside a module". This package
 * renders no SVGs of its own and tests none, so every export resolves to an inert
 * passthrough. A plain `.js` file so it stays out of the tsc build and the ESLint
 * sweep (both already ignore `*.js`).
 */
const React = require('react');

const Stub = (props) => React.createElement('svg', props);

module.exports = new Proxy(
  { __esModule: true, default: Stub },
  { get: (target, prop) => (prop in target ? target[prop] : Stub) },
);
