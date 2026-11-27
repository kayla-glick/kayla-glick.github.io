import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import ScrollSpy from 'bootstrap/js/dist/scrollspy';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import App from './App';
import './utils/store-scroll';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

window.addEventListener('load', () => {
  document.documentElement.classList.add('ready')

  new ScrollSpy(document.querySelector('main') as HTMLElement, {
    target: '#site-header'
  });
})

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

