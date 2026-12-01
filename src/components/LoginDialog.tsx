import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, X } from 'lucide-react';
import { backend } from '../backend';
import { NEWSLETTER_CONSENT } from '../config';
import { PRIVACY_URL } from '../content';
import { Logo } from './Decor';

interface Props {
  open: boolean;
  reason?: string;
  onClose: () => void;
  onSignedIn: () => void;
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function LoginDialog({ open, reason, onClose, onSignedIn }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState('');
  const [newsletter, setNewsletter] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [wait, setWait] = useState(0);

  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) { d.showModal(); setError(''); setSentTo(''); setWait(0); }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const fb = backend.mode === 'firebase';
  /** české schránky, kde e-mail z cizích domén často dorazí se zpožděním nebo do nevyžádané pošty */
  const czMailbox = /@(seznam|email|post|centrum|atlas|volny)\.(cz|sk)$/i.test(sentTo);

  async function resend() {
    setBusy(true); setError('');
    try { await backend.sendEmailLink(sentTo, newsletter); setWait(45); }
    catch (er) { setError((er as Error).message); }
    finally { setBusy(false); }
  }

  async function google() {
    setBusy(true); setError('');
    try { await backend.signInGoogle(newsletter); onSignedIn(); }
    catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  /** s Firebase pošle přihlašovací odkaz na e-mail; v ukázkovém režimu přihlásí hned */
  async function byEmail(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await backend.sendEmailLink(email.trim(), newsletter);
      if (fb) { setSentTo(email.trim()); setWait(45); } else onSignedIn();
    }
    catch (er) { setError((er as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <dialog ref={ref} className="login" aria-labelledby="login-title" onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="login-card">
        <button className="modal-close" aria-label="Zavřít" onClick={onClose}><X size={20} /></button>
        <div className="login-logo"><Logo /></div>
        <div className="eyebrow center">Váš adventní kalendář</div>
        <h2 id="login-title">{reason || 'Přihlaste se a otevírejte okénka'}</h2>
        <p className="login-lead">Otevřená okénka a slevové kódy si pamatujeme za vás, najdete je kdykoli v sekci Moje karty na mobilu i počítači.</p>

        {sentTo ? (
          <div className="login-sent" role="status">
            <CheckCircle2 size={34} />
            <strong>Odkaz je na cestě</strong>
            <span>Poslali jsme ho na <b>{sentTo}</b>. Otevřete e-mail a klikněte na odkaz, přihlásíte se hned. Tip: otevřete odkaz ve stejném prohlížeči, ve kterém jste o něj žádali, jinak vás web ještě jednou požádá o e-mail.</span>
            <span className="login-help">{czMailbox ? 'U schránek na Seznamu a podobných e-mail někdy dorazí až za několik minut nebo do složky Nevyžádaná pošta (spam). Najdete ho podle předmětu „Přihlášení“. ' : 'Nepřišel? Podívejte se do nevyžádané pošty. '}Pokud nic nedorazí ani po chvíli, pošlete si ho znovu, zkuste jinou adresu, nebo se přihlaste přes Google.</span>
            <button className="btn ghost-dark" onClick={resend} disabled={busy || wait > 0}>{busy ? 'Odesílám…' : wait > 0 ? `Poslat znovu za ${wait} s` : 'Poslat odkaz znovu'}</button>
            <button className="link" onClick={() => setSentTo('')}>Zadat jiný e-mail</button>
          </div>
        ) : (
          <>
            {fb && (
              <>
                <button className="btn google" onClick={google} disabled={busy}>
                  <GoogleIcon /> {busy ? 'Přihlašuji…' : 'Pokračovat přes Google'}
                </button>
                <div className="login-or"><span>nebo e-mailem</span></div>
              </>
            )}
            <form onSubmit={byEmail} className="login-form">
              <label htmlFor="login-email" className="sr-only">E-mail</label>
              <div className="input-icon">
                <Mail size={18} />
                <input id="login-email" type="email" required autoComplete="email" placeholder="vas@email.cz" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <button className="btn primary" disabled={busy}>{fb ? 'Poslat přihlašovací odkaz' : 'Vstoupit'} <ArrowRight size={17} /></button>
            </form>
            {fb && <p className="legal">Žádné heslo. Pošleme vám e-mail s odkazem, na který stačí kliknout.</p>}
          </>
        )}

        <label className="check small">
          <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} />
          <span>{NEWSLETTER_CONSENT.text} (Nepovinné.)</span>
        </label>
        {error && <div className="form-error" role="alert">{error}</div>}
        {!fb && <p className="legal demo">Ukázkový režim: přihlášení bez ověření, postup se ukládá jen v tomto prohlížeči. Na ostrém webu bude Google a přihlášení odkazem z e-mailu.</p>}
        <p className="legal">Přihlášením souhlasíte se zpracováním e-mailu za účelem provozu adventního kalendáře. <a href="#soukromi" onClick={onClose}>Více o soukromí</a> · <a href={PRIVACY_URL} target="_blank" rel="noreferrer">Zásady ochrany osobních údajů</a></p>
      </div>
    </dialog>
  );
}
