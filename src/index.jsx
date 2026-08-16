import React from 'react';
import ReactDOM from 'react-dom/client';
import { useEffect } from 'react';
import { store } from './store/store';
import { restoreSession } from './store/userSlice';
import { Provider, useDispatch } from 'react-redux';
import './styles/index.css';
import App from './app/App';

const AppWithSession = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return <App />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <AppWithSession />
    </Provider>
  </React.StrictMode>
);
