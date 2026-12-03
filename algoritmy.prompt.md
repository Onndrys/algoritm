---
mode: 'agent'
description: 'Vytvoří přístupnou českou výukovou stránku o základech algoritmů.'
---

# Zadání pro GitHub Copilot

Vytvoř nebo uprav responzivní českou výukovou webovou stránku na téma algoritmy podle zdrojového učiva v tomto repozitáři. Stránka má být srozumitelná začátečníkům, vizuálně čistá a použitelná na mobilu i počítači.

## Obsah, který je třeba zachovat

- Program vzniká ve dvou hlavních fázích: návrh algoritmu a zápis postupu v konkrétním programovacím jazyce.
- Algoritmus je přesný postup vedoucí k vykonání činnosti. Počítač vykoná jen zadané pokyny.
- Vlastnosti správného algoritmu: konečnost, věcná správnost, jednoznačnost, obecnost, opakovatelnost (determinismus) a srozumitelnost.
- Formy zápisu: slovní vyjádření, matematický zápis, rozhodovací tabulky, vývojové diagramy a počítačový program. Vysvětli jejich použití a hlavní výhody či omezení.
- Značky diagramů: mezní značka (ovál), vstup/výstup (kosodélník), zpracování (obdélník), rozhodnutí (kosočtverec), příprava cyklu (šestiúhelník), spojka (kolečko se stejným číslem na obou koncích) a podprogram (obdélník s postranními čarami).
- Upozorni na podmínky řešitelnosti: nedělit nulou a v reálných číslech neodmocňovat záporné číslo. U zlomku použij závorky, například `X := (A+B) / (C+D)`.
- Překladač převádí program z programovacího jazyka do strojového kódu.

## Funkční požadavky

- Přidej krátký interaktivní test s výběrem odpovědí, kontrolou nevyplněných otázek, vyhodnocením skóre a možností test resetovat.
- Správné odpovědi musí vycházet z dodaného klíče; neuváděj zavádějící tvrzení.
- Zobraz vývojový diagram nebo názornou ukázku toku algoritmu.
- Přidej přístupnou navigaci, sémantické HTML, viditelný focus, popisky formulářových prvků a podporu omezení animací.
- Udrž obsah a zdroje v souladu se souborem `citace.md`. Nevymýšlej externí zdroje ani citace; případné externí zdroje přesně uveď v `citace.md`.

## Implementace a ověření

- Respektuj existující technologii a styl projektu; nepřidávej závislosti, pokud nejsou potřeba.
- Používej validní HTML a správnou češtinu s diakritikou.
- Ověř, že všechny navigační odkazy míří na existující sekce, kvíz se správně vyhodnocuje a stránka funguje i na úzkém displeji.
- Udrž změny úzce zaměřené na výukovou stránku a související dokumentaci.
