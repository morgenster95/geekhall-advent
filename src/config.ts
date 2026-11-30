/**
 * NASTAVENÍ WEBU
 *
 * 1) Firebase – zkopírujte z Firebase Console → Project settings → Your apps → Web app (viz README).
 *    Tyto hodnoty nejsou tajné. Dokud je apiKey prázdný, web běží v UKÁZKOVÉM režimu
 *    (přihlášení jen e-mailem bez ověření, data jen v prohlížeči).
 */
export const FIREBASE = {
  apiKey: 'AIzaSyDU7gl07RzH1DUdEal-jBI824eQAQxZohI',
  authDomain: 'geekhall-advent.firebaseapp.com',
  projectId: 'geekhall-advent',
  storageBucket: 'geekhall-advent.firebasestorage.app',
  messagingSenderId: '335646152068',
  appId: '1:335646152068:web:b3876bffec76f9743df9d1',
};

/**
 * 'draft' = u nabídek a soutěží se ukazují poznámky „k potvrzení“ a fungují kontrolní odkazy.
 * 'live'  = ostrý provoz. Režim určuje sestavení, ne ruční přepsání: workflow staví větev `produkce`
 * (a zkušební kanál `final`) s VITE_CONTENT_MODE=live, ostatní sestavení jsou 'draft'.
 */
export const CONTENT_MODE: 'draft' | 'live' = import.meta.env.VITE_CONTENT_MODE === 'live' ? 'live' : 'draft';

/**
 * Klíč pro náhled všech okének před 1. prosincem: otevřete web s ?nahled=KLÍČ
 * (vypnutí: ?nahled=off). Kalendář je statický, takže nejde o zabezpečení – jen o pohodlné testování.
 */
export const PREVIEW_KEY = 'geekadvent';

/**
 * Kontrolní odkazy (?kontrola, ?nahled=…) odemykají všechna okénka. V ostré verzi (CONTENT_MODE = 'live') jsou VYPNUTÉ,
 * aby si nikdo nemohl předčasně otevřít slevové kódy. Testovací web je může mít zapnuté přes proměnnou
 * VITE_ALLOW_PREVIEW=true při sestavení (nastavuje ji workflow pro větev main a pro náhled na GitHub Pages).
 */
export const PREVIEW_ENABLED = (CONTENT_MODE as string) !== 'live' || import.meta.env.VITE_ALLOW_PREVIEW === 'true';

/**
 * Tajný testovací odkaz, který funguje i v ostré verzi. V repozitáři je jen otisk (SHA-256) hesla, heslo znají jen testeři.
 *   ?nahled=HESLO         všechna okénka odemčená, boostery zavřené (zkouška trhání)
 *   ?nahled=HESLO&vse     totéž, ale všech 24 karet rovnou otočených
 *   ?kontrola=HESLO       všech 24 karet otočených
 * Zrušení nebo výměna hesla: vyměňte tento otisk (postup v README, sekce Odkazy pro kontrolu). Prázdný řetězec = vypnuto.
 * Poznámka: kalendář je statický, tajný odkaz brání jen běžnému odemknutí, kódy samotné chrání až datum začátku platnosti v e-shopu.
 */
export const PREVIEW_TOKEN_SHA256 = '92e9c2d48ad578c3d885cc59a448e1a54c7ae3e0e610d6edd8b20363ca0817cc';

export const firebaseEnabled = () => !!FIREBASE.apiKey && !!FIREBASE.projectId;

/**
 * UKÁZKOVÁ VERZE PRO PREZENTACI
 * true = vše je odemčené a dá se proklikat bez přihlášení (postup se ukládá jen v prohlížeči).
 * Před ostrým spuštěním kampaně přepněte na false.
 */
export const DEMO_MODE = false;

/**
 * Kdo smí na stránce /?admin stahovat e-maily a soutěžní odpovědi (Google účty, malými písmeny).
 * Stejný seznam MUSÍ být i ve firestore.rules (funkce isAdmin), jinak databáze data nevydá.
 */
export const ADMIN_EMAILS: string[] = [
  'lekesd@gmail.com',
];

/**
 * Znění souhlasu s newsletterem. Ukládá se ke každému kontaktu spolu s datem souhlasu (kvůli GDPR).
 * Když text změníte, zvyšte verzi – u kontaktu pak uvidíte, s jakým zněním souhlasil.
 */
export const NEWSLETTER_CONSENT = {
  version: 'v1-2026-11',
  text: 'Chci dostávat e-mailem novinky a nabídky Geek Hall. Souhlas mohu kdykoli odvolat.',
};
