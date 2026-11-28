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

  // Ignore the strip behind the fixed header: after jumping to a section the
  // previous one still peeks out under it, and on short viewports that sliver
  // is enough for ScrollSpy to mark it active (e.g. the hero over "About").
  const header = document.getElementById('site-header') as HTMLElement;
  new ScrollSpy(document.querySelector('main') as HTMLElement, {
    target: header,
    rootMargin: `-${header.offsetHeight}px 0px -25%`
  });
})

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

