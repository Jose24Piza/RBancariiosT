import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const theme = savedTheme || (prefersDark ? 'dark' : 'light');
if (theme === 'dark') document.documentElement.classList.add('dark');

// Público objetivo (mayores de 40, visión no siempre óptima) → el tamaño de texto por
// defecto para cualquier visitante SIN preferencia guardada es "Grande" (antes era
// "Normal"). Si alguien ya guardó una preferencia explícita (incluyendo "normal", para
// quien sí prefiere el tamaño chico) esa elección se sigue respetando siempre.
const savedTextSize = localStorage.getItem('textSize');
if (savedTextSize === 'large' || savedTextSize === 'xlarge') {
  document.documentElement.setAttribute('data-text-size', savedTextSize);
} else if (savedTextSize !== 'normal') {
  document.documentElement.setAttribute('data-text-size', 'large');
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60 * 1000 },
  },
});

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </QueryClientProvider>
  </HelmetProvider>
);
