'use strict';
// MF-147 · task-559 (plan PLAN-559-v2 section 6c): web-only stand-in for react-native-maps, resolved by metro.config.js only when the platform is web AND
// REPORT_COMPARE_WEB is 1 (the comparison tool's measure server). The native map has no web build; each part draws an empty box at its declared style,
// so the report's map frames keep their size. Native and production bundles resolve the real package.
const React = require('react');
const { View } = require('react-native');

const part = (name) => {
  const C = (props) => React.createElement(View, { style: props.style, testID: props.testID, pointerEvents: 'none' }, name === 'MapView' ? props.children : null);
  C.displayName = `${name}WebStandIn`;
  return C;
};

module.exports = {
  __esModule: true,
  default: part('MapView'),
  Marker: part('Marker'),
  Polygon: part('Polygon'),
  Polyline: part('Polyline'),
  Circle: part('Circle'),
  PROVIDER_DEFAULT: undefined,
  PROVIDER_GOOGLE: 'google',
};
