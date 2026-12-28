import { createRoot } from 'react-dom/client';

import { Analytics } from '@vercel/analytics/react';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

// Dono pediu site sem zoom em todas as plataformas: sem pinça (iOS ignora
// user-scalable=no, mas respeita o cancelamento do gesturestart).
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('gesturechange', (e) => e.preventDefault());

// Dono pediu sem selecionar texto, sem copiar e sem clicar-e-segurar:
// bloqueia menu de contexto/long press no site todo, menos dentro dos
// campos de digitação (busca/formulário continuam editáveis).
document.addEventListener('contextmenu', (e) => {
  const t = e.target as HTMLElement | null;
  if (t?.closest('input, textarea, select, [contenteditable="true"]')) return;
  e.preventDefault();
});
document.addEventListener('selectstart', (e) => {
  const t = e.target as HTMLElement | null;
  if (t?.closest('input, textarea, select, [contenteditable="true"]')) return;
  e.preventDefault();
});
document.addEventListener('copy', (e) => {
  const t = e.target as HTMLElement | null;
  if (t?.closest('input, textarea, select, [contenteditable="true"]')) return;
  e.preventDefault();
});

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <App />
    <Analytics />
  </ErrorBoundary>,
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
