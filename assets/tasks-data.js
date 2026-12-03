window.TASKS=[
{
"t": "OB",
"title": "Materiały w cenach ewidencyjnych",
"time": "~25 min",
"a": "„DREWEX sp. z o.o.” ewidencjonuje koszty w układzie rodzajowym, materiały — w stałych cenach ewidencyjnych (materiał „M”: <b>20,00 zł/kg</b>), koszty zakupu zwiększają cenę nabycia. Czynny podatnik VAT, stawka 23%.<br>Salda na 1.03: <b>310</b> Materiały 40 000 (2 000 kg); <b>340</b> Odchylenia od cen ewidencyjnych materiałów 800 (Wn).",
"o": [
"FA — zakup 3 000 kg materiału „M” po 21,00 zł/kg netto + VAT.",
"FA — transport dostawy z op. 1: 1 500 zł netto + VAT.",
"PZ — przyjęto do magazynu 3 000 kg.",
"PK — odchylenia od cen ewidencyjnych dotyczące dostawy.",
"RW — wydano do produkcji 3 500 kg.",
"Protokół inwentaryzacji 31.03: niedobór 50 kg, uznany za ubytek naturalny w granicach norm.",
"PK — rozliczono odchylenia przypadające na rozchód (op. 5 i 6).",
"FA — zakup 1 000 kg po 21,50 zł netto + VAT; materiał do 31.03 nie dotarł."
],
"p": "Zaksięguj operacje; oblicz wskaźnik odchyleń; zamknij konta 310, 340, 300-3; ustal wartość materiałów w bilansie i zinterpretuj saldo 300-3.",
"c": [
[
"Odchylenia z zakupu (op. 4), zł",
4500
],
[
"Wskaźnik odchyleń, %",
5.3
],
[
"Odchylenia na rozchód RW, zł",
3710
],
[
"Saldo końcowe 310, zł",
29000
],
[
"Saldo końcowe 340 (Wn), zł",
1537
],
[
"Saldo 300-3 (Wn), zł",
21500
],
[
"Materiały w bilansie, zł",
52037
],
[
"Zużycie materiałów 401 razem, zł",
74763
]
],
"s": [
[
"1",
"FA zakup — netto",
"63 000",
"300-3",
"202-1"
],
[
"1",
"FA zakup — VAT",
"14 490",
"221-2",
"202-1"
],
[
"2",
"FA transport — netto",
"1 500",
"300-3",
"202-1"
],
[
"2",
"FA transport — VAT",
"345",
"221-2",
"202-1"
],
[
"3",
"PZ 3 000 kg × 20",
"60 000",
"310",
"300-3"
],
[
"4",
"Odchylenie: 64 500 − 60 000 (niekorzystne)",
"4 500",
"340",
"300-3"
],
[
"5",
"RW 3 500 kg × 20",
"70 000",
"401",
"310"
],
[
"6a",
"Niedobór 50 kg × 20",
"1 000",
"249-2",
"310"
],
[
"6b",
"Ubytek naturalny",
"1 000",
"401",
"249-2"
],
[
"7",
"Odchylenia: 71 000 × 5,3% (3 710 + 53)",
"3 763",
"401",
"340"
],
[
"8",
"FA — netto (materiał w drodze)",
"21 500",
"300-3",
"202-1"
],
[
"8",
"FA — VAT",
"4 945",
"221-2",
"202-1"
]
],
"n": "Wskaźnik = (800 + 4 500) ÷ (40 000 + 60 000) × 100 = <b>5,3%</b>. Odchylenia na RW: 70 000 × 5,3% = 3 710; na niedobór: 1 000 × 5,3% = 53.<br>310: 100 000 − 71 000 = <b>29 000</b> (kontrola: 1 450 kg × 20). 340: 5 300 − 3 763 = <b>1 537</b> Wn (= 29 000 × 5,3%).<br>300-3: saldo Wn <b>21 500</b> — materiał w drodze (faktura jest, dostawy nie ma); w bilansie w zapasach.<br>Bilans, materiały: 29 000 + 1 537 + 21 500 = <b>52 037</b>."
},
{
"t": "OB",
"title": "Towary w cenach zakupu, FIFO",
"time": "~25 min",
"a": "Hurtownia „HURTEX sp. z o.o.”: towary w rzeczywistych cenach zakupu, koszty zakupu w koszty okresu (402), rozchód <b>FIFO</b>, VAT 23%.<br>Saldo 1.04: <b>330</b> Towary 20 000 (400 szt. × 50 zł).",
"o": [
"5.04 FA + PZ — zakup 600 szt. po 55 zł netto (przez 300-4).",
"5.04 FA — transport dostawy z op. 1: 800 zł netto + VAT.",
"12.04 FA + WZ — sprzedaż 700 szt. po 80 zł netto.",
"20.04 FA + PZ — zakup 500 szt. po 58 zł netto.",
"25.04 FA + WZ — sprzedaż 300 szt. po 82 zł netto.",
"30.04 inwentaryzacja: stan rzeczywisty 490 szt.; niedobór uznano za ubytek naturalny w granicach norm.",
"30.04 cena sprzedaży netto towaru spadła do 56 zł/szt. — odpis aktualizujący (PK)."
],
"p": "Zaksięguj; ustal wartość rozchodu FIFO; wynik na sprzedaży towarów (przychody − wartość sprzedanych towarów − koszty zakupu); wartość bilansową towarów; rozlicz VAT. Dodatkowo: wartość WZ z 12.04 metodą średniej ważonej (ciągłej).",
"c": [
[
"WZ 12.04 (FIFO), zł",
36500
],
[
"WZ 25.04 (FIFO), zł",
16500
],
[
"Niedobór, zł",
580
],
[
"Odpis aktualizujący, zł",
980
],
[
"Towary w bilansie, zł",
27440
],
[
"Wynik na sprzedaży towarów, zł",
26220
],
[
"VAT do zapłaty, zł",
4094
],
[
"WZ 12.04 — średnia ważona, zł",
37100
]
],
"s": [
[
"1a",
"FA zakup 600 × 55 — netto",
"33 000",
"300-4",
"202-1"
],
[
"1a",
"FA — VAT",
"7 590",
"221-2",
"202-1"
],
[
"1b",
"PZ",
"33 000",
"330",
"300-4"
],
[
"2",
"Transport — netto",
"800",
"402",
"202-1"
],
[
"2",
"Transport — VAT",
"184",
"221-2",
"202-1"
],
[
"3a",
"FA sprzedaż 700 × 80 — brutto / netto / VAT",
"68 880",
"200-1",
"730 (56 000), 221-1 (12 880)"
],
[
"3b",
"WZ: 400 × 50 + 300 × 55",
"36 500",
"731",
"330"
],
[
"4a",
"FA zakup 500 × 58 — netto",
"29 000",
"300-4",
"202-1"
],
[
"4a",
"FA — VAT",
"6 670",
"221-2",
"202-1"
],
[
"4b",
"PZ",
"29 000",
"330",
"300-4"
],
[
"5a",
"FA sprzedaż 300 × 82 — brutto / netto / VAT",
"30 258",
"200-1",
"730 (24 600), 221-1 (5 658)"
],
[
"5b",
"WZ: 300 × 55",
"16 500",
"731",
"330"
],
[
"6a",
"Niedobór 10 szt. × 58",
"580",
"249-2",
"330"
],
[
"6b",
"Ubytek naturalny",
"580",
"731",
"249-2"
],
[
"7",
"Odpis 490 × (58 − 56)",
"980",
"761-2",
"370"
]
],
"n": "Ilości: 400 + 600 − 700 + 500 − 300 = 500 szt. w księgach; rzeczywiście 490 → niedobór 10 szt. (z partii po 58 zł).<br>330: 490 × 58 = 28 420; bilans: 28 420 − 980 = <b>27 440</b>.<br>Wynik na sprzedaży: 80 600 − (36 500 + 16 500 + 580) − 800 = <b>26 220</b> (odpis 980 to PKO, poza tym wynikiem).<br>VAT: należny 18 538 − naliczony 14 444 = <b>4 094</b> do zapłaty (przeksięgowania na 220-1).<br>Średnia ważona: (20 000 + 33 000) ÷ 1 000 = 53 zł → WZ 12.04 = 700 × 53 = <b>37 100</b>; potem (15 900 + 29 000) ÷ 800 = 56,125 zł."
},
{
"t": "ST",
"title": "Zakup, amortyzacja i sprzedaż maszyny",
"time": "~25 min",
"a": "„AUTO-SERWIS sp. z o.o.” — ŚT ewidencjonuje przez 300-2 i 240-1, amortyzacja liniowa od miesiąca następującego po przyjęciu, stawka dla maszyny <b>14%</b>. VAT w pełni odliczalny, 23%.",
"o": [
"10.03.2026 FA — maszyna diagnostyczna 96 000 zł netto + VAT.",
"12.03 FA — transport maszyny 1 500 zł netto + VAT.",
"14.03 FA — montaż i uruchomienie 2 500 zł netto + VAT.",
"15.03 OT — przyjęcie maszyny do używania.",
"20.03 FA — szkolenie pracowników z obsługi maszyny 800 zł (zw. z VAT).",
"25.03 WB — zapłata za maszynę (op. 1).",
"PK — amortyzacja za kwiecień 2026.",
"30.06.2028 FA — sprzedaż maszyny za 70 000 zł netto + VAT; LT (amortyzacja naliczona do końca czerwca 2028 włącznie)."
],
"p": "Ustal wartość początkową i plan amortyzacji (miesięczna, 2026, 2027); umorzenie i wartość netto na dzień sprzedaży; wynik ze sprzedaży. Dodatkowo: odpisy metodą degresywną (współczynnik 2,0) w latach 2026–2029 i rok przejścia na liniową.",
"c": [
[
"Wartość początkowa, zł",
100000
],
[
"Amortyzacja miesięczna, zł",
1166.67
],
[
"Amortyzacja za 2026, zł",
10500
],
[
"Umorzenie na 30.06.2028, zł",
31500
],
[
"Wartość netto przy sprzedaży, zł",
68500
],
[
"Wynik ze sprzedaży (+ zysk), zł",
1500
],
[
"Degresywna 2026, zł",
21000
],
[
"Degresywna 2027, zł",
22120
]
],
"s": [
[
"1",
"FA maszyna — netto",
"96 000",
"300-2",
"240-1"
],
[
"1",
"FA — VAT",
"22 080",
"221-2",
"240-1"
],
[
"2",
"Transport — netto",
"1 500",
"300-2",
"240-1"
],
[
"2",
"Transport — VAT",
"345",
"221-2",
"240-1"
],
[
"3",
"Montaż — netto",
"2 500",
"300-2",
"240-1"
],
[
"3",
"Montaż — VAT",
"575",
"221-2",
"240-1"
],
[
"4",
"OT",
"100 000",
"010-3",
"300-2"
],
[
"5",
"Szkolenie (nie zwiększa WP)",
"800",
"402",
"202-1"
],
[
"6",
"Zapłata",
"118 080",
"240-1",
"130-1"
],
[
"7",
"Amortyzacja IV: 100 000 × 14% ÷ 12",
"1 166,67",
"400",
"070-3"
],
[
"8a",
"FA sprzedaż — brutto / netto / VAT",
"86 100",
"240-2",
"760-1 (70 000), 221-1 (16 100)"
],
[
"8b",
"LT — umorzenie",
"31 500",
"070-3",
"010-3"
],
[
"8b",
"LT — wartość netto",
"68 500",
"761-1",
"010-3"
]
],
"n": "Roczna 14 000; 2026: kwiecień–grudzień 9 × 1 166,67 = <b>10 500</b>; 2027: 14 000; 2028: styczeń–czerwiec 7 000 → umorzenie <b>31 500</b>; netto 68 500; wynik 70 000 − 68 500 = <b>+1 500</b> (760-1 vs 761-1).<br>Degresywna 28%: 2026 — 100 000 × 28% × 9/12 = <b>21 000</b>; 2027 — 79 000 × 28% = <b>22 120</b>; 2028 — 56 880 × 28% = 15 926,40 (&gt; 14 000, zostaje); 2029 — 40 953,60 × 28% = 11 467,01 &lt; 14 000 → <b>od 2029 liniowa</b> 14 000 rocznie."
},
{
"t": "ST",
"title": "Budowa, ulepszenie, remont, likwidacja",
"time": "~20 min",
"a": "„BUDMAX sp. z o.o.”. Salda: 010-3 maszyna „X” 80 000, 070-3 60 000; 010-5 regał magazynowy 12 000, 070-5 9 600; 310 Materiały 50 000. Polityka: niskocenne (≤ 10 000 zł) — jednorazowo w zużycie materiałów.",
"o": [
"FA wykonawcy — budowa magazynu: 200 000 zł netto + VAT.",
"RW — materiały z magazynu na budowę: 18 000 zł.",
"WB — wpływ kredytu inwestycyjnego 150 000 zł.",
"WB — bank pobrał odsetki od kredytu za okres budowy: 3 200 zł.",
"FA — nadzór inwestorski 6 000 zł netto + VAT.",
"OT — przyjęcie magazynu do używania.",
"WB — odsetki od kredytu za miesiąc po oddaniu magazynu: 900 zł.",
"FA — modernizacja maszyny „X” (wzrost wydajności) 14 000 zł netto + VAT; OT ulepszenia.",
"FA — remont dachu biurowca 7 000 zł netto + VAT.",
"LT — likwidacja regału zniszczonego w pożarze.",
"FA — 5 krzeseł biurowych po 900 zł netto + VAT, oddane do używania."
],
"p": "Zaksięguj; ustal wartość początkową magazynu i nową wartość maszyny; miesięczną amortyzację magazynu (2,5%) i maszyny po ulepszeniu (14%); skutek likwidacji dla wyniku.",
"c": [
[
"Wartość początkowa magazynu, zł",
227200
],
[
"Amortyzacja miesięczna magazynu, zł",
473.33
],
[
"Nowa wartość początkowa maszyny „X”, zł",
94000
],
[
"Amortyzacja miesięczna maszyny po ulepszeniu, zł",
1096.67
],
[
"Strata z likwidacji regału (761-1), zł",
2400
],
[
"Koszty finansowe (odsetki po oddaniu), zł",
900
],
[
"VAT naliczony razem, zł",
53245
]
],
"s": [
[
"1",
"FA budowa — netto",
"200 000",
"080",
"240-1"
],
[
"1",
"FA — VAT",
"46 000",
"221-2",
"240-1"
],
[
"2",
"RW na budowę",
"18 000",
"080",
"310"
],
[
"3",
"Kredyt",
"150 000",
"130-1",
"134"
],
[
"4",
"Odsetki w okresie budowy",
"3 200",
"080",
"130-1"
],
[
"5",
"Nadzór — netto",
"6 000",
"080",
"240-1"
],
[
"5",
"Nadzór — VAT",
"1 380",
"221-2",
"240-1"
],
[
"6",
"OT magazyn",
"227 200",
"010-2",
"080"
],
[
"7",
"Odsetki po oddaniu",
"900",
"751-1",
"130-1"
],
[
"8",
"Modernizacja — netto",
"14 000",
"080",
"240-1"
],
[
"8",
"Modernizacja — VAT",
"3 220",
"221-2",
"240-1"
],
[
"8",
"OT ulepszenia",
"14 000",
"010-3",
"080"
],
[
"9",
"Remont — netto",
"7 000",
"402",
"202-1"
],
[
"9",
"Remont — VAT",
"1 610",
"221-2",
"202-1"
],
[
"10",
"LT — umorzenie",
"9 600",
"070-5",
"010-5"
],
[
"10",
"LT — wartość netto",
"2 400",
"761-1",
"010-5"
],
[
"11",
"Krzesła — netto (niskocenne)",
"4 500",
"401",
"202-1"
],
[
"11",
"Krzesła — VAT",
"1 035",
"221-2",
"202-1"
]
],
"n": "Magazyn: 200 000 + 18 000 + 3 200 + 6 000 = <b>227 200</b>; odsetki po oddaniu (900) — już koszty finansowe. Amortyzacja: 227 200 × 2,5% ÷ 12 = <b>473,33</b>.<br>Maszyna: 80 000 + 14 000 = <b>94 000</b> (ulepszenie &gt; 10 000 zł); 94 000 × 14% ÷ 12 = 1 096,67.<br>Remont przywraca stan pierwotny — koszt bieżący. Krzesła: ewidencja ilościowa pozabilansowa."
},
{
"t": "AP",
"title": "Kasa walutowa EUR, zaliczka, przewalutowanie",
"time": "~25 min",
"a": "„ORBIS sp. z o.o.”. Saldo 1.12: <b>100-2</b> Kasa walutowa 200 EUR = 860 zł (kurs 4,30, wpływ z własnego rachunku walutowego); 130-1 50 000 zł. Polityka: zakup walut — kurs sprzedaży banku; sprzedaż — kurs kupna; obrót własnymi środkami — kurs historyczny; koszty — średni NBP z dnia poprzedzającego; rozchód <b>FIFO</b>.",
"o": [
"3.12 — zakup w banku 500 EUR po kursie sprzedaży 4,35 (WB z rachunku bieżącego, KP).",
"5.12 — KW: zaliczka dla pracownika 600 EUR na podróż służbową.",
"12.12 — rozliczenie: koszty podróży 520 EUR (średni NBP z 11.12: 4,28), zwrot 80 EUR do kasy.",
"20.12 — sprzedaż w banku 50 EUR z kasy po kursie kupna 4,25 (KW, WB).",
"31.12 — wycena: średni NBP 4,32."
],
"p": "Prowadź ewidencję w PLN i EUR; ustal różnice kursowe (księgowe i podatkowe); zamknij 100-2.",
"c": [
[
"Wartość zakupionych 500 EUR, zł",
2175
],
[
"Wartość wypłaconej zaliczki, zł",
2600
],
[
"Koszty podróży, zł",
2225.6
],
[
"Zwrot 80 EUR do kasy, zł",
348
],
[
"Różnica kursowa na rozliczeniu zaliczki (ujemna), zł",
26.4
],
[
"Różnica przy sprzedaży 50 EUR (ujemna), zł",
5
],
[
"Różnica z wyceny 31.12 (ujemna), zł",
3.9
],
[
"Saldo 100-2 po wycenie, zł",
561.6
]
],
"s": [
[
"1a",
"WB: przelew na zakup waluty",
"2 175",
"139",
"130-1"
],
[
"1b",
"KP: 500 EUR × 4,35",
"2 175",
"100-2",
"139"
],
[
"2",
"KW: 200 × 4,30 + 400 × 4,35",
"2 600",
"234-2",
"100-2"
],
[
"3a",
"Koszty podróży 520 × 4,28",
"2 225,60",
"409",
"234-2"
],
[
"3b",
"KP zwrot 80 × 4,35 (historyczny)",
"348,00",
"100-2",
"234-2"
],
[
"3c",
"Różnica ujemna na zaliczce",
"26,40",
"751-4",
"234-2"
],
[
"4a",
"KW: 50 EUR × 4,25 (kurs kupna)",
"212,50",
"139",
"100-2"
],
[
"4b",
"WB: wpływ PLN",
"212,50",
"130-1",
"139"
],
[
"4c",
"Różnica: 50 × (4,35 − 4,25)",
"5,00",
"751-4",
"100-2"
],
[
"5",
"Wycena: 130 × (4,35 − 4,32)",
"3,90",
"751-4",
"100-2"
]
],
"n": "EUR: 200 + 500 − 600 + 80 − 50 = <b>130</b>. Po wypłacie zaliczki w kasie zostaje 100 EUR po 4,35; zwrot wraca po 4,35 → 180 EUR po 4,35; po sprzedaży 130 × 4,35 = 565,50; po wycenie 130 × 4,32 = <b>561,60</b>.<br>Zaliczka: wydano 2 600, koszty 2 225,60 + zwrot 348 = 2 573,60 → 26,40 ujemna.<br>Księgowo ujemne: 26,40 + 5,00 + 3,90 = <b>35,30</b> (RZiS: koszty finansowe). Podatkowo (art. 15a): 26,40 + 5,00 = <b>31,40</b>; wycena 3,90 — niezrealizowana."
},
{
"t": "RZ",
"title": "Odpisy aktualizujące i rozrachunki zagraniczne",
"time": "~20 min",
"a": "„LIDER S.A.”. Salda: <b>200-1</b> 46 440 — odbiorca A 24 600 (brutto), B 12 000, C 3 690, D 6 150; <b>200-2</b> odbiorca DE 5 000 EUR = 22 000 zł (4,40); <b>202-2</b> dostawca US 3 000 USD = 11 700 zł (3,90); <b>280</b> — brak.",
"o": [
"Sąd ogłosił upadłość odbiorcy A; należność niezabezpieczona — odpis aktualizujący 100%.",
"Nota odsetkowa dla odbiorcy B — 300 zł.",
"B zapłacił należność wraz z odsetkami (WB).",
"DE zapłacił 5 000 EUR na rachunek walutowy; średni NBP z dnia poprzedzającego 4,35.",
"Zapłacono dostawcy US 3 000 USD z rachunku bieżącego w PLN po kursie sprzedaży banku 3,98.",
"Otrzymano postanowienie komornika o nieściągalności należności od A.",
"Należność od C uległa przedawnieniu (bez odpisu).",
"Odbiorca D kwestionuje należność — odpis aktualizujący 50%."
],
"p": "Zaksięguj; zamknij 200-1 i 280; ustal wartość bilansową należności z tytułu dostaw, różnice kursowe i skutki podatkowe.",
"c": [
[
"Saldo 200-1, zł",
6150
],
[
"Saldo 280 (Ma), zł",
3075
],
[
"Należności z dostaw w bilansie (krajowe), zł",
3075
],
[
"Odpisy w PKO 761-2 razem, zł",
27675
],
[
"Ujemne różnice kursowe razem, zł",
490
],
[
"KUP z tytułu nieściągalności A (netto), zł",
20000
]
],
"s": [
[
"1",
"Odpis — A",
"24 600",
"761-2",
"280"
],
[
"2",
"Odsetki — B",
"300",
"200-1",
"750-2"
],
[
"3",
"Wpłata B",
"12 300",
"130-1",
"200-1"
],
[
"4a",
"Wpływ 5 000 EUR × 4,35",
"21 750",
"130-3",
"200-2"
],
[
"4b",
"Różnica ujemna 22 000 − 21 750",
"250",
"751-4",
"200-2"
],
[
"5a",
"Zapłata 3 000 USD × 3,98",
"11 940",
"202-2",
"130-1"
],
[
"5b",
"Różnica ujemna 11 940 − 11 700",
"240",
"751-4",
"202-2"
],
[
"6",
"Nieściągalność A — wykorzystanie odpisu",
"24 600",
"280",
"200-1"
],
[
"7",
"Przedawnienie C",
"3 690",
"761-3",
"200-1"
],
[
"8",
"Odpis 50% — D",
"3 075",
"761-2",
"280"
]
],
"n": "200-1: 46 440 + 300 − 12 300 − 24 600 − 3 690 = <b>6 150</b> (tylko D). 280: 24 600 + 3 075 − 24 600 = <b>3 075</b>. Bilans: 6 150 − 3 075 = <b>3 075</b>.<br>Podatki: odpis 24 600 w chwili tworzenia — nie KUP; po udokumentowaniu nieściągalności KUP = część stanowiąca przychód, bez VAT: 24 600 ÷ 1,23 = <b>20 000</b>. Przedawniona C — nie KUP. Odpis D — nie KUP."
},
{
"t": "AP",
"title": "Kasa i rachunek bieżący, inwentaryzacja kasy",
"time": "~20 min",
"a": "„HANDEL-POL sp. z o.o.”, czynny podatnik VAT (23%). Materiały kupowane przez pracowników z zaliczek są od razu zużywane (401).<br>Salda 1.03: <b>100-1</b> Kasa 3 200; <b>130-1</b> Rachunek bieżący 45 000; <b>200-1</b> Rozrachunki z odbiorcami 18 450; <b>202-1</b> Rozrachunki z dostawcami 24 600.",
"o": [
"KP — odbiorca wpłacił gotówką należność 2 460 zł.",
"30.03 KW — odprowadzono do banku 4 000 zł; wyciąg z tą wpłatą bank wystawi 1.04.",
"WB — wpływy od odbiorców 12 300 zł.",
"WB — zapłata zobowiązań wobec dostawców 18 450 zł.",
"WB — prowizja za prowadzenie rachunku 45 zł.",
"WB — odsetki od środków na rachunku 30 zł.",
"WB i KP z tego samego dnia — pobrano z banku do kasy 2 000 zł (księguj przez 139).",
"KW — zaliczka dla pracownika na zakup materiałów 800 zł.",
"Rozliczenie zaliczki: faktura za materiały 520 zł netto + VAT 119,60 zł; pracownik zwrócił resztę do kasy (KP).",
"31.03 inwentaryzacja kasy: stan rzeczywisty 2 950 zł; kierownik uznał różnicę za zawinioną przez kasjera."
],
"p": "Zaksięguj; zamknij konta 100-1, 130-1, 139, 200-1, 234-2; ustal kwotę środków pieniężnych w bilansie i zinterpretuj saldo 139.",
"c": [
[
"Saldo kasy 100-1, zł",
2950
],
[
"Niedobór w kasie, zł",
70.4
],
[
"Saldo 130-1, zł",
36835
],
[
"Saldo 139, zł",
4000
],
[
"Środki pieniężne w bilansie razem, zł",
43785
],
[
"Saldo 200-1, zł",
3690
],
[
"Saldo 234-2 (Wn), zł",
70.4
]
],
"s": [
[
"1",
"KP — wpłata należności gotówką",
"2 460",
"100-1",
"200-1"
],
[
"2",
"KW — odprowadzenie do banku (WB dopiero w kwietniu)",
"4 000",
"139",
"100-1"
],
[
"3",
"WB — wpływy od odbiorców",
"12 300",
"130-1",
"200-1"
],
[
"4",
"WB — zapłata dostawcom",
"18 450",
"202-1",
"130-1"
],
[
"5",
"WB — prowizja bankowa",
"45",
"402",
"130-1"
],
[
"6",
"WB — odsetki dopisane",
"30",
"130-1",
"750-2"
],
[
"7a",
"WB — pobranie gotówki",
"2 000",
"139",
"130-1"
],
[
"7b",
"KP — przyjęcie gotówki do kasy",
"2 000",
"100-1",
"139"
],
[
"8",
"KW — zaliczka dla pracownika",
"800",
"234-2",
"100-1"
],
[
"9a",
"Rozliczenie zaliczki — materiały netto (od razu w zużycie)",
"520,00",
"401",
"234-2"
],
[
"9a",
"Rozliczenie zaliczki — VAT",
"119,60",
"221-2",
"234-2"
],
[
"9b",
"KP — zwrot niewykorzystanej zaliczki: 800 − 639,60",
"160,40",
"100-1",
"234-2"
],
[
"10a",
"Niedobór w kasie: 3 020,40 − 2 950",
"70,40",
"249-2",
"100-1"
],
[
"10b",
"Niedobór zawiniony — obciążenie kasjera",
"70,40",
"234-2",
"249-2"
]
],
"n": "Kasa: 3 200 + 2 460 + 2 000 + 160,40 − 4 000 − 800 = 3 020,40 w księgach; rzeczywiście 2 950 → niedobór <b>70,40</b>.<br>130-1: 45 000 + 12 300 + 30 − 18 450 − 45 − 2 000 = <b>36 835</b>. 139: 4 000 + 2 000 − 2 000 = <b>4 000</b> Wn — wpłata w drodze do banku.<br>Bilans: środki w kasie i na rachunkach 2 950 + 36 835 = 39 785; inne środki pieniężne (w drodze) 4 000 → razem <b>43 785</b>.<br>234-2: 800 − 639,60 − 160,40 + 70,40 = <b>70,40</b> — należność od kasjera."
},
{
"t": "RZ",
"title": "Zaliczki, kompensata, odsetki, przedawnienie",
"time": "~20 min",
"a": "„MEBLOTEX sp. z o.o.”, czynny podatnik VAT (23%). Zaliczki ewidencjonuje na kontach 204-1 Zaliczki otrzymane i 204-3 Zafakturowane zaliczki otrzymane oraz 203-1 Zaliczki przekazane i 203-6 Zafakturowane zaliczki przekazane.<br>Salda 1.11: <b>200-1</b> Rozrachunki z odbiorcami 17 220 — A 9 840, B 4 920 (termin zapłaty minął ponad 3 lata temu), C 2 460; <b>202-1</b> Rozrachunki z dostawcami 15 990 — A 3 690, D 12 300; <b>280</b> — brak.",
"o": [
"WB — odbiorca E wpłacił zaliczkę na dostawę mebli 24 600 zł (brutto).",
"Wystawiono fakturę zaliczkową dla E.",
"Nota kompensacyjna z firmą A na kwotę zobowiązania wobec A.",
"Nota odsetkowa dla odbiorcy C za zwłokę — 85 zł.",
"WB — C zapłacił należność wraz z odsetkami.",
"Należność od B uległa przedawnieniu; odpisu aktualizującego nie tworzono.",
"Nota odsetkowa od dostawcy D — 140 zł.",
"WB — zapłacono D zobowiązanie wraz z odsetkami.",
"WB — przekazano dostawcy F zaliczkę na materiały 6 150 zł (brutto); otrzymano fakturę zaliczkową.",
"31.12 — odbiorca A ma trudności płatnicze: odpis aktualizujący 50% pozostałej należności."
],
"p": "Zaksięguj; zamknij konta 200-1, 202-1, 203-1, 203-6, 204-1, 204-3, 280; ustal pozycje bilansowe i skutki podatkowe (odsetki, przedawnienie, odpis).",
"c": [
[
"Saldo 200-1, zł",
6150
],
[
"Saldo 202-1, zł",
0
],
[
"Saldo 204-1, zł",
0
],
[
"Saldo 204-3 (Ma), zł",
20000
],
[
"Saldo 203-6 (Wn), zł",
5000
],
[
"Należności z dostaw w bilansie, zł",
3075
],
[
"Pozostałe koszty operacyjne razem, zł",
7995
],
[
"Zapłata dla D, zł",
12440
]
],
"s": [
[
"1",
"WB — zaliczka od odbiorcy E",
"24 600",
"130-1",
"204-1"
],
[
"2",
"Faktura zaliczkowa: VAT 24 600 × 23/123 = 4 600; netto 20 000",
"24 600",
"204-1",
"221-1 (4 600), 204-3 (20 000)"
],
[
"3",
"Kompensata z firmą A",
"3 690",
"202-1",
"200-1"
],
[
"4",
"Nota odsetkowa dla C",
"85",
"200-1",
"750-2"
],
[
"5",
"WB — wpłata C: 2 460 + 85",
"2 545",
"130-1",
"200-1"
],
[
"6",
"Przedawnienie należności od B (bez odpisu)",
"4 920",
"761-3",
"200-1"
],
[
"7",
"Nota odsetkowa od D",
"140",
"751-1",
"202-1"
],
[
"8",
"WB — zapłata dla D: 12 300 + 140",
"12 440",
"202-1",
"130-1"
],
[
"9a",
"WB — zaliczka dla dostawcy F",
"6 150",
"203-1",
"130-1"
],
[
"9b",
"Faktura zaliczkowa od F: VAT 6 150 × 23/123 = 1 150; netto 5 000",
"6 150",
"221-2 (1 150), 203-6 (5 000)",
"203-1"
],
[
"10",
"Odpis 50% należności od A: 6 150 × 50%",
"3 075",
"761-2",
"280"
]
],
"n": "Faktura zaliczkowa zamyka 204-1: VAT → 221-1, netto → 204-3 (tak jak w przykładowym zestawie egzaminacyjnym nr 1). U dostawcy F analogicznie: 203-1 → 221-2 i 203-6.<br>200-1: 17 220 + 85 − 3 690 − 2 545 − 4 920 = <b>6 150</b> (tylko A). 202-1: 15 990 + 140 − 3 690 − 12 440 = <b>0</b>. 204-1 i 203-1: <b>0</b>.<br>Bilans: należności z dostaw 6 150 − 3 075 = <b>3 075</b>; zaliczki na dostawy (aktywa, w zapasach) — 203-6 <b>5 000</b>; zaliczki otrzymane na dostawy (zobowiązania) — 204-3 <b>20 000</b>.<br>Przy fakturze końcowej dla E: Wn 200-1 / Ma 730 i 221-1 (pozostała część), a zafakturowaną zaliczkę przeksięgowuje się Wn 204-3 / Ma 730.<br>Podatki: odsetki 85 — przychód w chwili otrzymania; odsetki 140 — KUP w chwili zapłaty; przedawniona należność 4 920 — nie KUP; odpis 3 075 — nie KUP w chwili tworzenia."
},
{
"t": "OB",
"title": "Towary w cenach ewidencyjnych, dostawa niefakturowana",
"time": "~25 min",
"a": "„SPOŻ-HURT sp. z o.o.”: towary w stałych cenach ewidencyjnych (towar „T”: <b>40,00 zł/szt.</b>), odchylenia na koncie 350, VAT 23%.<br>Salda 1.05: <b>330</b> Towary 40 000 (1 000 szt.); <b>350</b> Odchylenia od cen ewidencyjnych towarów 500 (Wn).",
"o": [
"FA + PZ — zakup 1 000 szt. po 42,00 zł netto + VAT.",
"FA + PZ — zakup 500 szt. po 39,00 zł netto + VAT.",
"PZ — przyjęto 300 szt.; faktura do 31.05 nie wpłynęła (dostawa niefakturowana, wycena w cenie ewidencyjnej).",
"FA + WZ — sprzedaż 1 600 szt. po 60,00 zł netto + VAT.",
"31.05 inwentaryzacja: stan rzeczywisty 1 210 szt.; nadwyżkę kierownik zaliczył do pozostałych przychodów operacyjnych.",
"PK — odchylenia przypadające na sprzedane towary."
],
"p": "Zaksięguj; oblicz wskaźnik odchyleń (zapas początkowy i dostawy fakturowane z op. 1 i 2 — bez dostawy niefakturowanej i nadwyżki); zamknij konta 330, 350, 300-4; ustal wartość towarów w bilansie, wynik na sprzedaży towarów i VAT do zapłaty; zinterpretuj saldo 300-4.",
"c": [
[
"Odchylenie z op. 1, zł",
2000
],
[
"Wskaźnik odchyleń, %",
2
],
[
"Odchylenia na sprzedane towary, zł",
1280
],
[
"Saldo 330, zł",
48400
],
[
"Saldo 350 (Wn), zł",
720
],
[
"Saldo 300-4 (Ma), zł",
12000
],
[
"Towary w bilansie, zł",
49120
],
[
"Wynik na sprzedaży towarów, zł",
30720
],
[
"VAT do zapłaty, zł",
7935
]
],
"s": [
[
"1a",
"FA zakup 1 000 × 42 — netto",
"42 000",
"300-4",
"202-1"
],
[
"1a",
"FA zakup — VAT",
"9 660",
"221-2",
"202-1"
],
[
"1b",
"PZ 1 000 × 40",
"40 000",
"330",
"300-4"
],
[
"1c",
"Odchylenie niekorzystne",
"2 000",
"350",
"300-4"
],
[
"2a",
"FA zakup 500 × 39 — netto",
"19 500",
"300-4",
"202-1"
],
[
"2a",
"FA zakup — VAT",
"4 485",
"221-2",
"202-1"
],
[
"2b",
"PZ 500 × 40",
"20 000",
"330",
"300-4"
],
[
"2c",
"Odchylenie korzystne",
"500",
"300-4",
"350"
],
[
"3",
"PZ 300 × 40 — dostawa niefakturowana",
"12 000",
"330",
"300-4"
],
[
"4a",
"FA sprzedaż 1 600 × 60 — brutto / netto / VAT",
"118 080",
"200-1",
"730 (96 000), 221-1 (22 080)"
],
[
"4b",
"WZ 1 600 × 40",
"64 000",
"731",
"330"
],
[
"5a",
"Nadwyżka 10 szt. × 40",
"400",
"330",
"249-3"
],
[
"5b",
"Nadwyżka — decyzja kierownika",
"400",
"249-3",
"760-4"
],
[
"6",
"Odchylenia na WZ: 64 000 × 2%",
"1 280",
"731",
"350"
]
],
"n": "Wskaźnik = (500 + 2 000 − 500) ÷ (40 000 + 40 000 + 20 000) × 100 = <b>2%</b>; odchylenia na WZ: 64 000 × 2% = <b>1 280</b>.<br>Ilości: 1 000 + 1 000 + 500 + 300 − 1 600 = 1 200 szt. w księgach; rzeczywiście 1 210 → nadwyżka 10 szt.<br>330: 1 210 × 40 = <b>48 400</b>. 350: 500 + 2 000 − 500 − 1 280 = <b>720</b> Wn (kontrola: (100 000 − 64 000) × 2%).<br>300-4: saldo Ma <b>12 000</b> — dostawa niefakturowana (towar jest, faktury nie ma); w bilansie zobowiązanie wobec dostawcy.<br>Bilans: 48 400 + 720 = <b>49 120</b>. Wynik na sprzedaży: 96 000 − 64 000 − 1 280 = <b>30 720</b> (nadwyżka 400 — osobno w PPO). VAT: 22 080 − (9 660 + 4 485) = <b>7 935</b>."
},
{
"t": "ST",
"title": "Tabela amortyzacyjna i zmiany w ŚT w ciągu roku",
"time": "~25 min",
"a": "„TRANS-BUD sp. z o.o.” — amortyzacja liniowa od miesiąca następującego po przyjęciu do używania (także po ulepszeniu), do miesiąca zbycia włącznie; VAT 23%.<br>ŚT na 1.01.2026: <b>A</b> budynek biurowy (010-2) — WP 600 000, umorzenie 90 000, stawka 2,5%; <b>B</b> samochód ciężarowy (010-4) — WP 240 000, umorzenie 144 000, stawka 20%; <b>C</b> koparka (010-3) — WP 300 000, umorzenie 60 000, stawka 20%.",
"o": [
"15.03 — FA i OT: serwer D (010-3) 18 000 zł netto + VAT; stawka 30%.",
"31.05 — FA: modernizacja koparki C 30 000 zł netto + VAT; OT ulepszenia tego samego dnia.",
"31.08 — FA: sprzedaż samochodu B za 100 000 zł netto + VAT; LT.",
"10.10 — otrzymano w darowiźnie maszynę E (010-3) o wartości rynkowej 36 000 zł; stawka 10%.",
"31.12 — amortyzacja za 2026 r. według tabeli amortyzacyjnej.",
"31.12 — rozliczenie RMK dotyczącego darowizny."
],
"p": "Sporządź tabelę amortyzacji na 2026 r.; zaksięguj; ustal wynik ze sprzedaży samochodu, wartość netto ŚT w bilansie na 31.12.2026 i saldo 840-2.",
"c": [
[
"Amortyzacja budynku A, zł",
15000
],
[
"Amortyzacja samochodu B, zł",
32000
],
[
"Amortyzacja koparki C, zł",
63500
],
[
"Amortyzacja serwera D, zł",
4050
],
[
"Amortyzacja maszyny E, zł",
600
],
[
"Amortyzacja razem 2026, zł",
115150
],
[
"Wynik ze sprzedaży samochodu (+ zysk), zł",
36000
],
[
"ŚT netto w bilansie 31.12, zł",
750850
],
[
"Saldo 840-2 (Ma), zł",
35400
]
],
"s": [
[
"1a",
"FA zakup serwera — netto",
"18 000",
"300-2",
"240-1"
],
[
"1a",
"FA zakup serwera — VAT",
"4 140",
"221-2",
"240-1"
],
[
"1b",
"OT serwera",
"18 000",
"010-3",
"300-2"
],
[
"2a",
"FA modernizacja koparki — netto",
"30 000",
"080",
"240-1"
],
[
"2a",
"FA modernizacja — VAT",
"6 900",
"221-2",
"240-1"
],
[
"2b",
"OT ulepszenia",
"30 000",
"010-3",
"080"
],
[
"3a",
"FA sprzedaż samochodu — brutto / netto / VAT",
"123 000",
"240-2",
"760-1 (100 000), 221-1 (23 000)"
],
[
"3b",
"LT — umorzenie: 144 000 + 32 000",
"176 000",
"070-4",
"010-4"
],
[
"3b",
"LT — wartość netto",
"64 000",
"761-1",
"010-4"
],
[
"4",
"Darowizna maszyny E",
"36 000",
"010-3",
"840-2"
],
[
"5",
"Amortyzacja 2026 razem",
"115 150",
"400",
"070-2 (15 000), 070-3 (68 150), 070-4 (32 000)"
],
[
"6",
"Rozliczenie RMK równolegle z amortyzacją E (XI–XII)",
"600",
"840-2",
"760 (PPO)"
]
],
"n": "A: 600 000 × 2,5% = <b>15 000</b>. B: 240 000 × 20% ÷ 12 = 4 000 × 8 mies. (I–VIII) = <b>32 000</b>; umorzenie 176 000, netto 64 000, wynik 100 000 − 64 000 = <b>+36 000</b>.<br>C: 300 000 × 20% ÷ 12 = 5 000 × 5 (I–V) + 330 000 × 20% ÷ 12 = 5 500 × 7 (VI–XII) = <b>63 500</b>. D: 18 000 × 30% ÷ 12 = 450 × 9 (IV–XII) = <b>4 050</b>. E: 36 000 × 10% ÷ 12 = 300 × 2 (XI–XII) = <b>600</b>.<br>Netto 31.12: A 495 000; C 330 000 − 123 500 = 206 500; D 13 950; E 35 400 → razem <b>750 850</b>.<br>840-2: 36 000 − 600 = <b>35 400</b> Ma; rozliczenie 600 do PPO równoważy amortyzację E — dla wyniku neutralne."
}
];
