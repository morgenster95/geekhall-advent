/**
 * Pravidla soutěží adventního kalendáře: stránka /?pravidla
 * Znění vychází z pravidel obdobné soutěže a je upravené pro Geek Hall. Před ostrým spuštěním ho má schválit pořadatel
 * (nejlépe i právník): zejména věk, jedna výhra na osobu, zveřejnění jména výherce a lhůty.
 */
import { useEffect, useState } from 'react';
import { OPERATOR, PRIVACY_URL, SHOP } from '../content';
import { checkToken, currentDay, simulatedDay } from '../preview';
import { Logo } from './Decor';

const PUBLISHED = '30. 11. 2026';

/** Do kterého dne je kalendář zveřejněný. Pravidla jednotlivých soutěží se ukážou až od dne, kdy se soutěž v kalendáři objeví. */
function usePublishedDay() {
  const [day, setDay] = useState(currentDay);
  useEffect(() => {
    let off = false;
    void checkToken().then((r) => { if (!off && r !== 'none') setDay(simulatedDay() ?? 24); });
    return () => { off = true; };
  }, []);
  return day;
}

export function Rules() {
  const day = usePublishedDay();
  return (
    <main className="rules-page wrap">
      <article className="rules-card">
        <a href="./" className="rules-logo"><Logo /></a>
        <h1>Pravidla soutěží Adventního kalendáře Geek Hall 2026</h1>
        <p className="muted">Tento dokument obsahuje pravidla soutěží („soutěže“), které jsou součástí adventního kalendáře Geek Hall 2026 („kalendář“). Pravidla každé soutěže se na této stránce zveřejní v den, kdy se soutěž v kalendáři objeví. Než se zapojíte, přečtěte si je prosím pozorně. Odesláním přihlášky do soutěže s nimi vyjadřujete souhlas.</p>

        <h2>Společná pravidla (platí pro všechny soutěže v kalendáři)</h2>

        <h3>Pořadatel</h3>
        <p>Pořadatelem a organizátorem soutěží je společnost <b>{OPERATOR.name}</b>, IČ: {OPERATOR.ico}, se sídlem {OPERATOR.address}, {OPERATOR.register}, provozovatel e-shopu Geek Hall (<a href={SHOP} target="_blank" rel="noreferrer">geekhall.cz</a>), která je také příslibujícím a poskytovatelem výher (dále jen „pořadatel“).</p>

        <h3>Doba konání</h3>
        <p>Kalendář běží od 1. 12. 2026 do 24. 12. 2026. Konkrétní lhůty pro přihlášení do jednotlivých soutěží jsou uvedeny u každé z nich níže. Přihlášky odeslané po uzávěrce se nezapočítávají.</p>

        <h3>Kdo se může zúčastnit</h3>
        <p>Soutěže se může zúčastnit fyzická osoba, která je v den odeslání přihlášky starší 18 let a má doručovací adresu v České republice. Ze soutěží jsou vyloučeni zaměstnanci pořadatele, osoby jim blízké (ve smyslu § 22 zákona č. 89/2012 Sb., občanského zákoníku) a osoby, které se na přípravě nebo organizaci soutěží přímo či nepřímo podílejí.</p>

        <h3>Podmínky účasti</h3>
        <ul>
          <li>Účast je zdarma a <b>není podmíněna nákupem</b> ani jinou protihodnotou.</li>
          <li>Do každé soutěže se může jeden účastník zapojit jen jednou, a to po přihlášení (Google účtem nebo odkazem z e-mailu) a s platným kontaktním e-mailem.</li>
          <li>Jeden účastník může ze všech soutěží v kalendáři získat nejvýše jednu výhru. Pokud by vyhrál víc soutěží, výhra z dřívější soutěže zůstává a v další soutěži se losuje či vyhlašuje další pořadí.</li>
          <li>Je zakázáno používat více účtů, automatizované nástroje nebo jiný nepoctivý postup. Takový účastník bude z soutěže vyloučen.</li>
        </ul>

        <h3>Určení a kontaktování výherce</h3>
        <ul>
          <li>Výherce pořadatel kontaktuje e-mailem uvedeným v přihlášce <b>nejpozději do 7 dnů po ukončení dané soutěže</b>.</li>
          <li>Výherce potvrdí přijetí výhry odpovědí na e-mail do 7 dnů od jeho odeslání. Pokud se neozve, nebo výhru odmítne, výhra propadá a pořadatel stejným způsobem osloví náhradního výherce.</li>
          <li>Výsledky mohou být zveřejněny na webu a sociálních sítích Geek Hall (viz Zveřejnění jména výherce).</li>
        </ul>

        <h3>Výhry a jejich předání</h3>
        <ul>
          <li>Výhrou je dárkový poukaz do e-shopu Geek Hall v uvedené hodnotě. Poukaz odešleme výherci e-mailem <b>nejpozději do 14 dnů</b> od vyhlášení výherce.</li>
          <li>Poukaz je platný do 31. 1. 2027, nelze jej vyplatit v penězích ani vyměnit za jiné plnění a je určen k nákupu v e-shopu Geek Hall (geekhall.cz).</li>
          <li>Výherce není povinen výhru přijmout. Na výhru není právní nárok a nelze ji vymáhat soudní cestou.</li>
          <li>Pořadatel může výhru nahradit plněním obdobného typu a hodnoty.</li>
        </ul>

        <h3>Zveřejnění jména výherce</h3>
        <p>Účastí v soutěži výherce souhlasí s tím, že pořadatel může na webu a sociálních sítích Geek Hall zveřejnit jeho jméno a první písmeno příjmení (bez dalších údajů). Pokud si zveřejnění nepřeje, stačí to napsat na <a href={'mailto:' + OPERATOR.email}>{OPERATOR.email}</a> a jméno se neuvede.</p>

        <h3>Oprávnění pořadatele</h3>
        <p>Pořadatel může kdykoli změnit pravidla, soutěž prodloužit, předčasně ukončit nebo zrušit, a to zveřejněním změny na této stránce. Může vyloučit účastníka, který porušuje pravidla nebo jedná nepoctivě. Soutěže mají povahu veřejného příslibu odměny ve smyslu § 2884 a násl. občanského zákoníku a řídí se českým právem.</p>

        <h3>Osobní údaje</h3>
        <ul>
          <li><b>Správce:</b> {OPERATOR.name}, IČ: {OPERATOR.ico}, se sídlem {OPERATOR.address}, {OPERATOR.register}, kontakt: <a href={'mailto:' + OPERATOR.email}>{OPERATOR.email}</a>.</li>
          <li><b>Jaké údaje:</b> e-mail (při přihlášení přes Google i jméno z účtu), kontaktní e-mail z přihlášky, soutěžní odpověď a případný obsah, který do soutěže zašlete, a u výherce údaje potřebné k předání výhry.</li>
          <li><b>Proč a na jakém základě:</b> k organizaci soutěže, vyhodnocení, kontaktování výherců a předání výher (plnění veřejného příslibu a oprávněný zájem pořadatele na řádném průběhu soutěže), k vedení účetnictví a daní tam, kde to vyžaduje zákon, a ke zveřejnění výsledků (oprávněný zájem). E-mail pro zasílání novinek zpracováváme jen na základě samostatného souhlasu, který lze kdykoli odvolat.</li>
          <li><b>Jak dlouho:</b> údaje ze soutěží uchováváme po dobu 3 měsíců od vyhlášení výsledků, u výherců po dobu nezbytnou k předání výhry a splnění zákonných povinností. Údaje z kalendáře (otevřená okénka) do 31. 3. 2027, kontakty se souhlasem do jeho odvolání.</li>
          <li><b>Komu předáváme:</b> údaje zpracovává pro pořadatele jako zpracovatel společnost Google (služba Firebase: přihlášení, databáze a hosting). Dalším osobám údaje nepředáváme.</li>
          <li><b>Vaše práva:</b> právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku proti zpracování na základě oprávněného zájmu. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů (<a href="https://www.uoou.cz" target="_blank" rel="noreferrer">www.uoou.cz</a>). Svá práva uplatníte na <a href={'mailto:' + OPERATOR.email}>{OPERATOR.email}</a>. Více v <a href={PRIVACY_URL} target="_blank" rel="noreferrer">zásadách ochrany osobních údajů</a>.</li>
        </ul>

        {day >= 5 && (
          <>
          <h2>Soutěž o poukaz v hodnotě 3 000 Kč (okénko 5. 12.)</h2>
        <ul>
          <li><b>Doba konání:</b> od 5. 12. 2026 do 23. 12. 2026 do 23:59.</li>
          <li><b>Jak se zapojit:</b> v okénku 5. 12. adventního kalendáře vyplnit e-mail a potvrdit souhlas s pravidly.</li>
          <li><b>Výhra:</b> 1× dárkový poukaz do e-shopu Geek Hall v hodnotě 3 000 Kč, platný do 31. 1. 2027.</li>
          <li><b>Výběr výherce:</b> výherce vylosujeme náhodně ze všech platných přihlášek 24. 12. 2026 a téhož dne mu pošleme e-mail. O losování pořizujeme protokol.</li>
        </ul>
          </>
        )}

        {day >= 13 && (
          <>
          <h2>Soutěž Kolik balíčků jsme letos odeslali? (okénko 13. 12.)</h2>
        <ul>
          <li><b>Doba konání:</b> od 13. 12. 2026 do 18. 12. 2026 do 23:59.</li>
          <li><b>Jak se zapojit:</b> v okénku 13. 12. adventního kalendáře zadat číselný tip a e-mail a potvrdit souhlas s pravidly.</li>
          <li><b>Výhra:</b> 1× dárkový poukaz do e-shopu Geek Hall v hodnotě 1 000 Kč, platný do 31. 1. 2027.</li>
          <li><b>Výběr výherce:</b> vyhrává účastník, jehož tip je nejblíže počtu balíčků, které Geek Hall odeslal v roce 2026. Za tento počet se považuje počet dokončených objednávek v e-shopu Geek Hall k 18. 12. 2026 podle evidence pořadatele. Při stejně blízkých tipech vyhrává ten, který byl odeslán dříve.</li>
          <li><b>Vyhlášení:</b> výherce vyhlásíme 21. 12. 2026 a pošleme mu e-mail.</li>
        </ul>
          </>
        )}

        {day >= 19 && (
          <>
          <h2>Soutěž o nejlepší geek koutek (okénko 19. 12.)</h2>
        <ul>
          <li><b>Doba konání:</b> od 19. 12. 2026 do 22. 12. 2026 do 23:59.</li>
          <li><b>Jak se zapojit:</b> v okénku 19. 12. adventního kalendáře nahrát fotografii vlastního geek koutku, vyplnit e-mail a potvrdit souhlas s pravidly. Fotografie musí být vlastní a neupravená a nesmí zobrazovat osoby bez jejich souhlasu.</li>
          <li><b>Výhra:</b> 1× dárkový poukaz do e-shopu Geek Hall v hodnotě 2 000 Kč, platný do 31. 1. 2027.</li>
          <li><b>Výběr výherce:</b> výherce vybere komise pořadatele podle toho, který koutek je nejoriginálnější.</li>
          <li><b>Fotografie:</b> účastník uděluje pořadateli bezplatný a nevýhradní souhlas se zveřejněním zaslané fotografie bez uvedení jména na webu a sociálních sítích Geek Hall, a to nejdéle po dobu 3 let od ukončení kalendáře. Souhlas lze odvolat e-mailem na adrese {OPERATOR.email}, fotografie pak bude odstraněna.</li>
          <li><b>Vyhlášení:</b> výherce vyhlásíme 23. 12. 2026 a pošleme mu e-mail.</li>
        </ul>
          </>
        )}

        <h2>Slevové kódy v kalendáři (nejde o soutěž)</h2>
        <p>Slevové kódy, které najdete v okénkách kalendáře, nejsou součástí soutěží. Uplatníte je zadáním v košíku e-shopu Geek Hall. U každého kódu je uvedena platnost, kategorie zboží, na kterou se sleva vztahuje, minimální nákup a případně maximální hodnota objednávky. Sleva se počítá jen z produktů v uvedené kategorii, pokud není u kódu uvedeno jinak. Dále se uplatňují obchodní podmínky e-shopu (<a href={SHOP + 'obchodni-podminky/'} target="_blank" rel="noreferrer">geekhall.cz/obchodni-podminky</a>).</p>

        <p className="muted">Pravidla jsou platná od 1. 12. 2026. Zveřejněno: {PUBLISHED}. Dotazy k soutěžím: <a href={'mailto:' + OPERATOR.email}>{OPERATOR.email}</a>.</p>
        <a href="./" className="btn primary">Zpět do kalendáře</a>
      </article>
    </main>
  );
}
