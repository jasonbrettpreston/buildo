// Jest mock for react-native-maps (task-467, Expo SDK 55 hop: react-native-maps 1.27 looks up its native TurboModule with
// TurboModuleRegistry.getEnforcing when it is imported, and the Node test environment has no native binary, so every test that imports
// SurfaceRenderer failed to load). Each part renders a plain View that keeps its props and children; the part name is on rnmPart, as in
// the lot map page test's own mock (__tests__/lotMapPage.behaviour.test.tsx), which still overrides this one there.
'use strict';

const React = require('react');
const { View } = require('react-native');

const part = (name) => {
  const C = (props) => React.createElement(View, { ...props, testID: props.testID ?? `rnm-${name}`, rnmPart: name }, props.children);
  C.displayName = name;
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
