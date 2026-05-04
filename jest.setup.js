/* global jest */

import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-camera-kit', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    CameraType: {
      Back: 'back',
      Front: 'front',
    },
    Camera: props => React.createElement(View, props),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    SafeAreaProvider: ({children}) => children,
    SafeAreaView: ({children}) => React.createElement(View, null, children),
    useSafeAreaInsets: () => ({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    }),
  };
});
