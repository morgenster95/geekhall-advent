import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, X } from 'lucide-react';
import { backend } from '../backend';
import { Logo } from './Decor';

interface Props { open: boolean; onClose: () => void; onDone: () => void }

/** Okno ve stylu webu: potvrzení e-mailu, když se odkaz z e-mailu otevřel v jiném prohlížeči, než o něj uživatel žádal. */
export function EmailConfirmDialog({ open, onClose, onDone }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) { d.showModal(); setError(''); }
    if (!open && d.open) d.close();
  }, [open]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError('');
    try { await backend.confirmEmailLink(email.trim()); onDone(); }
    catch (er) { setError((er as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <dialog ref={ref} className="login" aria-labelledby="confirm-title" onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="login-card">
        <button className="modal-close" aria-label="Zavřít" onClick={onClose}><X size={20} /></button>
        <div className="login-logo"><Logo /></div>
        <div className="eyebrow center">Váš adventní kalendář</div>
        <h2 id="confirm-title">Dokončete přihlášení</h2>
        <p className="login-lead">Odkaz jste otevřeli v jiném prohlížeči nebo aplikaci, než ve které jste o něj žádali. Z bezpečnostních důvodů prosím zadejte e-mail, na který jsme ho poslali.</p>
        <form onSubmit={submit} className="login-form">
          <label htmlFor="confirm-email" className="sr-only">E-mail</label>
          <div className="input-icon">
            <Mail size={18} />
            <input id="confirm-email" type="email" required autoComplete="email" placeholder="vas@email.cz" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className="btn primary" disabled={busy}>{busy ? 'Přihlašuji…' : 'Dokončit přihlášení'} <ArrowRight size={17} /></button>
        </form>
        {error && <div className="form-error" role="alert">{error}</div>}
      </div>
    </dialog>
  );
}
