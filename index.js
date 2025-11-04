/**
 * @format
 */

import App from './App';
import {Navigation} from 'react-native-navigation';

Navigation.registerComponent('Landing', () => App);
Navigation.events().registerAppLaunchedListener(() => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: 'Landing',
            },
          },
        ],
        options: {
          topBar: {
            drawBehind: false,
            title: {text: 'RNN Bug'},
            background: {
              color: {
                light: 'blue',
                dark: 'blue',
              },
            },
            height: 60,
            visible: true,
          },
          statusBar: {
            backgroundColor: 'transparent',
          },
        },
      },
    },
  });
});
