import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles.css';
import App from './App';
import { Admin } from './components/Admin';
import { Rules } from './components/Rules';

/** adresa bez začátku (základní cesta webu): „“ = kalendář, „pravidla“ = pravidla soutěží, „admin“ = správa */
const base = import.meta.env.BASE_URL;
const rel = (location.pathname.startsWith(base) ? location.pathname.slice(base.length) : location.pathname.replace(/^\//, '')).replace(/\/+$/, '');
const q = new URLSearchParams(location.search);
const page = rel === 'admin' || q.has('admin') ? <Admin /> : rel === 'pravidla' || q.has('pravidla') ? <Rules /> : <App />;

createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>);
