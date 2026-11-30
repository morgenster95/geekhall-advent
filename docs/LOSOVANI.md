# Losování a vyhodnocení soutěží

V kalendáři jsou tři soutěže. Na žádnou se nesmí zapomenout. Uzávěrky hlídá databáze sama (po termínu už odpověď nejde odeslat), vyhodnocení ale musí někdo provést ručně.

## Termíny (všechny časy jsou české)

| Soutěž | Okénko | Přihlášky do | Co udělat | Vyhlášení |
| --- | --- | --- | --- | --- |
| Poukaz 3 000 Kč (e-mail) | 5. 12. | 23. 12. 2026, 23:59 | **vylosovat** | 24. 12. 2026 (e-mail výherci ještě týž den) |
| Kolik balíčků jsme odeslali? (tip čísla) | 13. 12. | 18. 12. 2026, 23:59 | **vyhodnotit** nejbližší tip | 21. 12. 2026 |
| Nejlepší geek koutek (fotka) | 19. 12. | 22. 12. 2026, 23:59 | **vybrat** komisí z fotek | 23. 12. 2026 |

Doporučení: hned teď si dejte do kalendáře tři připomínky na den po uzávěrce (19. 12., 23. 12. a 24. 12.).

## Postup krok za krokem

1. Otevřete `https://<adresa kalendáře>/?admin` a přihlaste se Google účtem správce (musí být v `ADMIN_EMAILS` v `src/config.ts` a ve `firestore.rules`).
2. Klikněte na **Obnovit**, ať se načtou nejnovější přihlášky.
3. V části **Losování a vyhodnocení soutěží**:
   - **Soutěž 5. 12.**: tlačítko *Vylosovat*. Vybere se výherce a dva náhradníci (náhodně, kryptograficky náhodným generátorem prohlížeče).
   - **Soutěž 13. 12.**: nejdřív do pole zadejte **skutečný počet dokončených objednávek v e-shopu k 18. 12. 2026** (v době přípravy to bylo 4 620, do uzávěrky se číslo změní, proto ho vždy vezměte až k termínu uzávěrky), pak *Vyhodnotit*. Vyhrává nejbližší tip, při shodě ten odeslaný dřív. Počítají se jen dokončené objednávky, stejně jako je uvedeno v pravidlech.
   - **Soutěž 19. 12.**: nelosuje se. Tlačítkem *Fotky ze soutěže* zobrazte fotky a komise vybere nejoriginálnější koutek. Jméno výherce si zapište do protokolu ručně.
4. Klikněte na **Zkopírovat protokol** a text uložte (e-mail sobě, dokument, složka s kampaní). Protokol obsahuje čas losování, pravidlo, počet účastníků, výherce a náhradníky. Je to doklad pro případ reklamace nebo dotazu.
5. Výherci napište na **kontaktní e-mail** z protokolu (ten zadal v soutěži), ne na e-mail Google účtu. Pošlete poukaz podle pravidel (platnost do 31. 1. 2027 u soutěží 13. a 19. 12.).
6. Pokud se výherce neozve do rozumné lhůty (doporučujeme 7 dní), použijte prvního náhradníka a opět to zapište.
7. Výsledek zveřejněte tak, jak slibují pravidla (vyhlášení 24. 12., 21. 12. a 23. 12.), v pravidlech je uvedeno, že výherce dostane e-mail.

## Na co si dát pozor

- Před losováním **zkontrolujte přihlášky**: duplicity nejsou možné (jeden účet = jedna odpověď na okénko), ale vyřaďte zjevně nepoctivé nebo nesmyslné (například tip mimo rozumný rozsah).
- Testovací odpovědi z kontrolního režimu (`?kontrola`, `?nahled=…`) se do exportu a losování **nepočítají**.
- Po skončení soutěží smažte soutěžní údaje do tří měsíců od vyhlášení (viz sekce Soukromí na webu). Fotografie smíte zveřejnit jen se souhlasem, který účastník při odeslání potvrdil.
- Když bude potřeba losování opakovat (například výherce odmítne), použijte náhradníky z protokolu a nový protokol uložte vedle prvního.
