/**
 * @module App
 * @description The root component that wraps the entire application with necessary context providers.
 */

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import AppRouter from './components/AppRouter'; // Placeholder for Navigation

const App: React.FC = () => {
  return (
    <Provider store={store}>
      {/* Main application component */}
      <AppRouter /> 
    </Provider>
  );
};

export default App;
