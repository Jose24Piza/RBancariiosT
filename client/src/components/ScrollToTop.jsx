import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// React Router (a diferencia de la navegación tradicional del navegador) NO regresa el
// scroll al inicio al cambiar de página — por eso al entrar a una propiedad desde el
// listado, con el listado scrolleado hasta abajo, la ficha se abría a media pantalla en
// vez de arriba. Solo se resetea en navegación "hacia adelante" (PUSH/REPLACE — un click
// en un link, o un redirect); con el botón atrás/adelante del navegador (POP) se respeta
// la posición donde la persona se había quedado, como hace cualquier sitio no-SPA.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
}
