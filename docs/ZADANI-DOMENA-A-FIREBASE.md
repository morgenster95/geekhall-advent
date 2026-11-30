# Zadání: doména a Firebase pro Adventní kalendář Geek Hall 2026

Cíl: kalendář poběží na vlastní adrese **advent.geekhall.cz** (návrh, lze zvolit jinou subdoménu), ukládat bude do Firebase (přihlášení přes Google, databáze soutěží, hosting) a spustí se **1. 12. 2026 o půlnoci**.

Do spuštění jsou potřeba tři role. Jeden člověk může zastat víc rolí.

| Role | Co dělá | Kdy |
| --- | --- | --- |
| **A. Správce DNS** domény geekhall.cz | vytvoří záznamy pro subdoménu advent | co nejdřív po kroku 7 níže |
| **B. Majitel Google/Firebase účtu** | založí Firebase projekt, nastaví přihlášení, databázi a vlastní doménu | co nejdřív |
| **C. Vývojář** (GitHub repozitář `morgenster95/geekhall-advent`) | vyplní konfiguraci, nasadí web | po kroku B |

Důležité: Firebase projekt založte pod **firemním Google účtem Geek Hall**, ne pod osobním. Účet se stává správcem databáze i soutěžních dat.

---

## A. Zadání pro správce DNS (text k odeslání)

> Prosíme o vytvoření subdomény **advent.geekhall.cz** pro adventní kalendář (hostuje Google Firebase). Konkrétní hodnoty záznamů vám pošleme z Firebase konzole (obvykle jeden TXT záznam pro ověření vlastnictví a jeden nebo dva záznamy typu A, případně CNAME). Vložte je přesně tak, jak je Firebase zobrazí. **Prosíme nic neměnit u hlavní domény geekhall.cz, u e-mailu (MX, SPF, DKIM) ani u webu.** Po vložení nám dejte vědět, ověření a vystavení certifikátu (HTTPS) trvá obvykle do několika hodin, nejdéle do 24 hodin.

## B. Firebase krok za krokem (majitel účtu)

1. **Projekt.** Otevřete https://console.firebase.google.com → *Add project* → název `geekhall-advent`. Google Analytics nezapínejte. Pokud ID `geekhall-advent` už existuje, Firebase navrhne jiné: zapište si ho, vývojář ho změní v `.firebaserc` a v GitHub proměnné `FIREBASE_PROJECT_ID`.
2. **Tarif.** Stačí bezplatný **Spark**. Kalendář používá Authentication, Firestore a Hosting. Kvóty bohatě stačí pro tisíce návštěvníků. Fotky ze soutěže se ukládají zmenšené do databáze (pod 900 kB).
3. **Webová aplikace.** *Project settings* (ozubené kolo) → *Your apps* → ikona `</>` → název `Advent` → *Register app*. Firebase zobrazí objekt `firebaseConfig`. **Zkopírujte ho a pošlete vývojáři** (hodnoty nejsou tajné). Obsahuje `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`.
4. **Přihlášení přes Google.** *Build → Authentication → Get started → Sign-in method → Google → Enable*. Vyplňte e-mail pro podporu a uložte. Pak *Settings → Authorized domains* → *Add domain* → `advent.geekhall.cz`. Doména `<projekt>.web.app` tam už je.
5. **Databáze.** *Build → Firestore Database → Create database* → **Production mode** → lokalita **eur3 (Europe)**. Lokalitu nelze později změnit. Pravidla (`firestore.rules`) se nahrají automaticky při nasazení webu (viz C), nic dalšího nevypisujte ručně.
6. **Hosting.** *Build → Hosting → Get started* (průvodce lze klikat dál bez instalace nástrojů). Poté *Add custom domain* → `advent.geekhall.cz`. Firebase zobrazí DNS záznamy. **Pošlete je správci DNS (role A).** Do ověření může být stav „Pending“, to je normální.
7. **Klíč pro nasazení z GitHubu.** V Google Cloud Console (https://console.cloud.google.com, vyberte projekt `geekhall-advent`) → *IAM & Admin → Service Accounts → Create service account* → název `github-deploy`. Přidělte role **Firebase Hosting Admin**, **Firebase Rules Admin** a **Service Usage Consumer**. Pak u účtu *Keys → Add key → Create new key → JSON* a stažený soubor pošlete vývojáři bezpečným kanálem (ne e-mailem v čitelné podobě). Pokud první nasazení hlásí chybějící oprávnění, přidejte roli, kterou chybová hláška jmenuje.
8. **Správce administrace.** Určete Google účet (e-mail), který bude na `/?admin` stahovat kontakty a losovat soutěže. Pošlete vývojáři.

## C. Úkoly pro vývojáře

1. **Konfigurace** v `src/config.ts`:
   - `FIREBASE` doplnit z kroku B3. Pro `authDomain` ponechte výchozí `<projectId>.firebaseapp.com`. Přihlášení oknem funguje i na vlastní doméně. Kdyby se na iPhonu přihlášení zacyklilo, nastavte `authDomain: 'advent.geekhall.cz'` a v Google Cloud Console → *APIs & Services → Credentials → OAuth 2.0 Client (Web, vytvořil Firebase)* přidejte do *Authorized redirect URIs* adresu `https://advent.geekhall.cz/__/auth/handler`.
   - `ADMIN_EMAILS` nastavit na e-mail správce (krok B8). **Stejný e-mail musí být ve `firestore.rules` ve funkci `isAdmin()`.** Nastaveno na lekesd@gmail.com (správce Geek Hall) v obou souborech.
   - `CONTENT_MODE` se **nepřepisuje ručně**. Větev `produkce` se vždy sestaví v ostrém režimu (`VITE_CONTENT_MODE=live`): zmizí poznámky „k potvrzení“ a **vypnou se kontrolní odkazy `?kontrola` a `?nahled`**, takže si nikdo nemůže předčasně odemknout slevové kódy. Přesnou ostrou verzi lze předem vyzkoušet ručním spuštěním workflow „Nasazení na Firebase“ se zaškrtnutou „zkouška“ (zkušební kanál `final`).
   - `DEMO_MODE` musí zůstat `false`.
2. **Provozovatel** v `src/content.ts` (`OPERATOR`): doplněno od zadavatele: Svět karet s.r.o., IČ 11858770, sídlo Hlavní 66/29, 696 04 Svatobořice-Mistřín (pouze fakturační adresa, osobní odběr není možný), zapsaná u Krajského soudu v Brně, oddíl C, vložka 124865. Adresa kamenné prodejny (`STORE_ADDRESS`) je zvlášť. DIČ se v kalendáři nezobrazuje. Zkontrolovat odkazy na obchodní podmínky a ochranu osobních údajů (v kalendáři vedou na geekhall.cz).
3. **GitHub** (Settings → Secrets and variables → Actions):
   - secret `FIREBASE_SERVICE_ACCOUNT` = obsah JSON klíče z kroku B7,
   - volitelně proměnná `FIREBASE_PROJECT_ID`, pokud se ID liší od `geekhall-advent`.
4. **Nasazení.** Push do větve `main` nasadí **testovací kanál** Firebase (adresa `…--test-….web.app`, platí 30 dní). Push do větve **`produkce`** nasadí **ostrý web** a pravidla databáze. Postup: ověřit na testu, pak `main` sloučit do `produkce`. Větev `produkce` se musí nejdřív vytvořit z `main`.
5. **Slevové kódy v e-shopu.** Založit 13 kódů podle `docs/slevove-kody.csv` (podmínky, kategorie, platnosti). Před spuštěním každý zkusit v košíku.

## D. Kontrola před spuštěním (checklist)

- [ ] Web běží na https://advent.geekhall.cz a ukazuje certifikát bez varování.
- [ ] Přihlášení přes Google funguje na počítači, na Androidu i na iPhonu (Safari).
- [ ] V testu se otevře okénko, uloží se postup, po odhlášení a opětovném přihlášení je stav zachovaný.
- [ ] Soutěž: odeslání přihlášky funguje, druhé odeslání v témže okénku to odmítne.
- [ ] `/?admin` pustí jen správce, export CSV a losování fungují.
- [ ] `firestore.rules` jsou nasazená (Firebase Console → Firestore → Rules, vidíte ve funkci `isAdmin()` správný e-mail).
- [ ] `CONTENT_MODE = 'live'`, na ostré doméně **nefunguje** `?kontrola` (musí zůstat zamčené).
- [ ] Zamčená okénka se odemykají o půlnoci českého času. Před 1. 12. 2026 je vše zamčené.
- [ ] Pravidla soutěží (`/pravidla`) a sekce Soukromí v patičce odpovídají skutečnosti (provozovatel, kontakt, doba uložení).
- [ ] Všech 13 kódů funguje v košíku a platí jen na uvedené kategorie, v uvedeném rozmezí a do uvedeného data.

## E. Co po spuštění

- Losování a vyhodnocení soutěží: viz [LOSOVANI.md](LOSOVANI.md). **Termíny 23. 12. (soutěž z 19. 12.), 21. 12. (13. 12.) a 24. 12. (5. 12.)** si dejte do kalendáře.
- Kontakty ze souhlasu s newsletterem se exportují v `/?admin` (jen ti, kdo souhlas zaškrtli).
- Po skončení akce (31. 1. 2027 poslední platnost kódu) smažte soutěžní údaje podle textu v sekci Soukromí (3 měsíce od vyhlášení výsledků) a rozhodněte, zda web vypnout nebo přesměrovat na e-shop.
