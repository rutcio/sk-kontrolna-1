window.DR=[
{
"t": "AP",
"q": "Wpłata gotówki z kasy do banku (KW), wyciągu jeszcze brak",
"w": [
"139"
],
"m": [
"100-1",
"100"
],
"e": "Pieniądze wyszły z kasy, ale bank ich jeszcze nie pokazał — są „w drodze” (139). Po otrzymaniu WB: Wn 130-1 / Ma 139."
},
{
"t": "AP",
"q": "Wpływ na rachunek bieżący gotówki odprowadzonej wcześniej z kasy (WB)",
"w": [
"130-1",
"130"
],
"m": [
"139"
],
"e": "Drugi krok wpłaty: bank pokazał pieniądze, zamykamy środki w drodze."
},
{
"t": "AP",
"q": "Pobranie gotówki z rachunku: WB zaksięgowano wcześniej, teraz KP",
"w": [
"100-1",
"100"
],
"m": [
"139"
],
"e": "KP księguje tylko kasę; druga strona to środki w drodze 139, a nie bank."
},
{
"t": "AP",
"q": "Wpłata gotówką należności od odbiorcy (KP)",
"w": [
"100-1",
"100"
],
"m": [
"200-1",
"200"
],
"e": "Gotówka wpływa do kasy, należność maleje."
},
{
"t": "AP",
"q": "Zapłata zobowiązania wobec dostawcy z rachunku bieżącego (WB)",
"w": [
"202-1",
"202"
],
"m": [
"130-1",
"130"
],
"e": "Zobowiązanie maleje, środki na rachunku maleją."
},
{
"t": "AP",
"q": "Prowizja bankowa za prowadzenie rachunku (WB, układ rodzajowy)",
"w": [
"402"
],
"m": [
"130-1",
"130"
],
"e": "Opłaty i prowizje bankowe — usługi obce 402."
},
{
"t": "AP",
"q": "Odsetki od środków na rachunku bieżącym dopisane przez bank",
"w": [
"130-1",
"130"
],
"m": [
"750-2"
],
"e": "Przychody finansowe z tytułu odsetek — 750-2."
},
{
"t": "AP",
"q": "Niedobór gotówki ujawniony przy inwentaryzacji kasy",
"w": [
"249-2",
"240-2"
],
"m": [
"100-1",
"100"
],
"e": "Najpierw na 249-2 — do wyjaśnienia przyczyny."
},
{
"t": "AP",
"q": "Niedobór w kasie uznany za zawiniony przez kasjera",
"w": [
"234-2",
"234"
],
"m": [
"249-2",
"240-2"
],
"e": "Zawiniony — obciążenie pracownika 234-2; niezawiniony — 761-3."
},
{
"t": "AP",
"q": "Nadwyżka gotówki w kasie ujawniona przy inwentaryzacji",
"w": [
"100-1",
"100"
],
"m": [
"249-3",
"240-3"
],
"e": "Gotówki jest więcej → Wn kasa; po decyzji Wn 249-3 / Ma 760-4."
},
{
"t": "AP",
"q": "Zakup waluty do kasy walutowej — przelew PLN z rachunku bieżącego (WB)",
"w": [
"139"
],
"m": [
"130-1",
"130"
],
"e": "Pieniądze w drodze; potem KP: Wn 100-2 / Ma 139 po kursie sprzedaży banku."
},
{
"t": "AP",
"q": "Przyjęcie zakupionej waluty do kasy walutowej (KP)",
"w": [
"100-2"
],
"m": [
"139"
],
"e": "Drugi krok zakupu waluty."
},
{
"t": "AP",
"q": "Ujemna różnica kursowa przy sprzedaży waluty z kasy walutowej",
"w": [
"751-4"
],
"m": [
"100-2"
],
"e": "Waluta wyszła po kursie historycznym wyższym niż wpływ PLN po kursie kupna → koszt finansowy."
},
{
"t": "AP",
"q": "Wycena kasy walutowej na 31.12 — średni kurs NBP wyższy od historycznego",
"w": [
"100-2"
],
"m": [
"750-5"
],
"e": "Wartość waluty rośnie → Wn 100-2; przychód finansowy niezrealizowany."
},
{
"t": "AP",
"q": "Przelew waluty z własnego rachunku walutowego do kasy walutowej (WB)",
"w": [
"139"
],
"m": [
"130-3"
],
"e": "Kurs historyczny, bez różnic kursowych; potem KP: Wn 100-2 / Ma 139."
},
{
"t": "RZ",
"q": "Odpis aktualizujący należność od odbiorcy w upadłości",
"w": [
"761-2"
],
"m": [
"280",
"280-1"
],
"e": "Krok 1 (wątpliwość): koszt teraz (761-2), należność zostaje na 200-1, korekta — na 280."
},
{
"t": "RZ",
"q": "Nieściągalność należności, na którą był odpis",
"w": [
"280",
"280-1"
],
"m": [
"200-1",
"200"
],
"e": "Krok 2 (pewna nieściągalność): spisujemy należność w ciężar utworzonego odpisu — nowego kosztu nie ma."
},
{
"t": "RZ",
"q": "Dodatnia różnica kursowa przy wpływie należności w EUR",
"w": [
"200-2"
],
"m": [
"750-5"
],
"e": "Wpłynęło więcej PLN, niż zaksięgowano → na 200-2 zostaje saldo Ma → zamykamy Wn 200-2. Dodatnia różnica = przychód → zawsze Ma 750-5. Kontrahenci zagraniczni — 200-2."
},
{
"t": "RZ",
"q": "Wypłata zaliczki na delegację z kasy krajowej",
"w": [
"234-2",
"234"
],
"m": [
"100-1",
"100"
],
"e": "Pracownik musi się rozliczyć → należność od pracownika 234-2."
},
{
"t": "RZ",
"q": "Rozliczenie delegacji — koszty podróży (układ rodzajowy)",
"w": [
"409"
],
"m": [
"234-2",
"234"
],
"e": "Koszty podróży służbowych — 409 w szkoleniowym wykazie kont."
},
{
"t": "RZ",
"q": "Wpływ zaliczki od odbiorcy na rachunek bieżący",
"w": [
"130-1",
"130"
],
"m": [
"204-1",
"204"
],
"e": "Zaliczka to nie należność, tylko zobowiązanie do dostawy → 204-1. Faktura zaliczkowa: Wn 204-1 / Ma 221-1 (VAT) i Ma 204-3 (netto) — 204-1 się zamyka. Przy fakturze końcowej: Wn 204-3 / Ma 730."
},
{
"t": "RZ",
"q": "Faktura sprzedaży towarów — VAT należny",
"w": [
"200-1",
"200"
],
"m": [
"221-1"
],
"e": "VAT należny powiększa należność od odbiorcy."
},
{
"t": "RZ",
"q": "Faktura zakupu usługi transportowej — VAT naliczony",
"w": [
"221-2"
],
"m": [
"202-1",
"202"
],
"e": "VAT naliczony powiększa zobowiązanie wobec dostawcy."
},
{
"t": "RZ",
"q": "Kompensata należności i zobowiązania wobec tego samego kontrahenta",
"w": [
"202-1",
"202"
],
"m": [
"200-1",
"200"
],
"e": "Obie strony maleją o tę samą kwotę."
},
{
"t": "RZ",
"q": "Nota odsetkowa wystawiona odbiorcy za zwłokę w zapłacie",
"w": [
"200-1",
"200"
],
"m": [
"750-2"
],
"e": "Odsetki od należności — przychody finansowe."
},
{
"t": "RZ",
"q": "Nota odsetkowa otrzymana od dostawcy",
"w": [
"751-1"
],
"m": [
"202-1",
"202"
],
"e": "Odsetki od zobowiązań — koszty finansowe."
},
{
"t": "RZ",
"q": "Należność przedawniona, bez odpisu aktualizującego — kwota główna",
"w": [
"761-3"
],
"m": [
"200-1",
"200"
],
"e": "Bez odpisu — bezpośrednio do pozostałych kosztów operacyjnych."
},
{
"t": "RZ",
"q": "Odsetki od należności przedawnionej, bez odpisu",
"w": [
"751-5"
],
"m": [
"200-1",
"200"
],
"e": "Część odsetkowa — koszty finansowe 751-5."
},
{
"t": "RZ",
"q": "Przekazanie dostawcy zaliczki na poczet dostawy materiałów (WB)",
"w": [
"203-1"
],
"m": [
"130-1",
"130"
],
"e": "Zaliczka przekazana — 203-1; w bilansie: zaliczki na dostawy."
},
{
"t": "RZ",
"q": "VAT z faktury zaliczkowej otrzymanej od dostawcy",
"w": [
"221-2"
],
"m": [
"203-1"
],
"e": "VAT naliczony z faktury zaliczkowej: Wn 221-2 / Ma 203-1; w tym samym dekrecie netto Wn 203-6 Zafakturowane zaliczki — 203-1 się zamyka."
},
{
"t": "RZ",
"q": "Odbiorca zapłacił należność objętą odpisem — rozwiązanie odpisu",
"w": [
"280",
"280-1"
],
"m": [
"760-3"
],
"e": "Odpis przestał być potrzebny → PPO 760-3 (tak w zad. 1.2.10)."
},
{
"t": "RZ",
"q": "Odpis aktualizujący naliczone odsetki od należności",
"w": [
"751-3"
],
"m": [
"280",
"280-1"
],
"e": "Odsetki — koszty finansowe 751-3."
},
{
"t": "RZ",
"q": "Należność od odbiorcy zagranicznego za towary (WDT, VAT 0%) — przychód",
"w": [
"200-2"
],
"m": [
"730"
],
"e": "Kontrahent zagraniczny — 200-2; kurs średni NBP z dnia poprzedzającego."
},
{
"t": "RZ",
"q": "Zapłata zobowiązania wobec dostawcy zagranicznego z rachunku walutowego",
"w": [
"202-2"
],
"m": [
"130-3"
],
"e": "Rachunek walutowy — 130-3."
},
{
"t": "RZ",
"q": "Ujemna różnica kursowa przy zapłacie zobowiązania w EUR",
"w": [
"751-4"
],
"m": [
"202-2"
],
"e": "Zapłacono więcej PLN, niż zaksięgowano → saldo Wn 202-2 zamykamy po stronie Ma; koszt finansowy."
},
{
"t": "RZ",
"q": "Dodatnia różnica kursowa z wyceny bilansowej należności w EUR (kurs wzrósł)",
"w": [
"200-2"
],
"m": [
"750-5"
],
"e": "Należność rośnie → Wn 200-2; przychód finansowy niezrealizowany."
},
{
"t": "RZ",
"q": "Zwrot do kasy niewykorzystanej części zaliczki przez pracownika",
"w": [
"100-1",
"100"
],
"m": [
"234-2",
"234"
],
"e": "Część zaliczki wraca do kasy."
},
{
"t": "RZ",
"q": "Dostawca umorzył część zobowiązania (kwota główna)",
"w": [
"202-1",
"202"
],
"m": [
"760-4"
],
"e": "Umorzone zobowiązanie — PPO 760-4 (odsetki — 750-6)."
},
{
"t": "OB",
"q": "Faktura zakupu materiałów — wartość netto (przez rozliczenie zakupu)",
"w": [
"300-3",
"300"
],
"m": [
"202-1",
"202"
],
"e": "Faktura zawsze przechodzi przez 300 w rzeczywistej cenie netto; VAT osobno Wn 221-2."
},
{
"t": "OB",
"q": "PZ — przyjęcie materiałów w cenie ewidencyjnej",
"w": [
"310"
],
"m": [
"300-3",
"300"
],
"e": "PZ: ilość × cena ewidencyjna, zawsze w korespondencji z 300."
},
{
"t": "OB",
"q": "Odchylenie niekorzystne dotyczące zakupionych materiałów",
"w": [
"340"
],
"m": [
"300-3",
"300"
],
"e": "Odchylenie powstaje na koncie 300: faktura (cena rzeczywista) kontra PZ (cena ewidencyjna). Konta 310 nie ruszamy — jest na nim zawsze tylko cena ewidencyjna."
},
{
"t": "OB",
"q": "RW — materiały wydane do produkcji (układ rodzajowy)",
"w": [
"401"
],
"m": [
"310"
],
"e": "Układ rodzajowy — 401 „Zużycie materiałów”. Konto 500 to układ kalkulacyjny (przy obu układach dodatkowo Wn 500 / Ma 490)."
},
{
"t": "OB",
"q": "Korzystne odchylenia przypadające na zużyte materiały",
"w": [
"340"
],
"m": [
"401"
],
"e": "Odchylenie korzystne jest na Ma 340. Przy rozchodzie zdejmujemy je (Wn 340) i zmniejszamy zużycie (Ma 401) — tak w rozwiązaniu zad. 1.3.4. Niekorzystne odwrotnie: Wn 401 / Ma 340."
},
{
"t": "OB",
"q": "WZ — wydanie sprzedanych towarów (ceny rzeczywiste)",
"w": [
"731"
],
"m": [
"330"
],
"e": "Wartość sprzedanych towarów — 731; towar schodzi z magazynu 330."
},
{
"t": "OB",
"q": "Faktura sprzedaży towarów — wartość netto",
"w": [
"200-1",
"200"
],
"m": [
"730"
],
"e": "Należność brutto na 200-1, przychód netto 730, VAT Ma 221-1."
},
{
"t": "OB",
"q": "Niedobór materiałów ujawniony w inwentaryzacji",
"w": [
"249-2",
"240-2"
],
"m": [
"310"
],
"e": "Najpierw na konto rozliczeniowe 249-2 — do decyzji kierownika."
},
{
"t": "OB",
"q": "Niedobór zawiniony — obciążenie magazyniera",
"w": [
"234-2",
"234"
],
"m": [
"249-2",
"240-2"
],
"e": "Decyzja zdejmuje niedobór z 249-2. Magazyn 310 został już zmniejszony w poprzedniej operacji — drugi raz go nie ruszamy."
},
{
"t": "OB",
"q": "Nadwyżka towarów ujawniona w inwentaryzacji",
"w": [
"330"
],
"m": [
"249-3",
"240-3"
],
"e": "Nadwyżka = więcej towaru → aktywo rośnie → Wn 330. Po decyzji: Wn 249-3 / Ma 760-4."
},
{
"t": "OB",
"q": "Odpis aktualizujący wartość towarów",
"w": [
"761-2"
],
"m": [
"370"
],
"e": "Odpis = koszt (761-2) + osobne konto korygujące 370. Konta 330 nie zmieniamy; w bilansie 330 − 370."
},
{
"t": "OB",
"q": "Faktura zakupu towarów — wartość netto (przez rozliczenie zakupu)",
"w": [
"300-4",
"300"
],
"m": [
"202-1",
"202"
],
"e": "Towary — 300-4, materiały — 300-3."
},
{
"t": "OB",
"q": "PZ — przyjęcie towarów do magazynu",
"w": [
"330"
],
"m": [
"300-4",
"300"
],
"e": "PZ zamyka rozliczenie zakupu po stronie Ma."
},
{
"t": "OB",
"q": "Transport zakupionych towarów — nieistotny, polityka: w koszty okresu",
"w": [
"402"
],
"m": [
"202-1",
"202"
],
"e": "Uproszczenie: koszty zakupu w koszty okresu (zad. 1.3.3, wariant b)."
},
{
"t": "OB",
"q": "Odchylenia niekorzystne przypadające na sprzedane towary",
"w": [
"731"
],
"m": [
"350"
],
"e": "Niekorzystne zwiększają wartość sprzedanych towarów."
},
{
"t": "OB",
"q": "Niedobór materiałów w granicach norm ubytków naturalnych",
"w": [
"401"
],
"m": [
"249-2",
"240-2"
],
"e": "Ubytek naturalny materiałów — 401; towarów — 731."
},
{
"t": "OB",
"q": "Niedobór towarów ponad normy, niezawiniony",
"w": [
"761-3"
],
"m": [
"249-2",
"240-2"
],
"e": "Niezawiniony ponad normę — pozostałe koszty operacyjne."
},
{
"t": "OB",
"q": "Rozwiązanie odpisu aktualizującego towary (przyczyna ustała)",
"w": [
"370"
],
"m": [
"760-3"
],
"e": "Jak w zad. 1.3.8: Wn 370 / Ma 760-3."
},
{
"t": "OB",
"q": "Zwrot do magazynu niewykorzystanych materiałów z produkcji (ZW)",
"w": [
"310"
],
"m": [
"401"
],
"e": "Odwrotność RW — zmniejsza zużycie."
},
{
"t": "OB",
"q": "Nadwyżka materiałów — decyzja kierownika: przychód",
"w": [
"249-3",
"240-3"
],
"m": [
"760-4"
],
"e": "Drugi krok nadwyżki: zamykamy 249-3 do PPO."
},
{
"t": "ST",
"q": "Faktura zakupu maszyny — wartość netto (rozliczenie zakupu ŚT)",
"w": [
"300-2"
],
"m": [
"240-1",
"202-1"
],
"e": "Maszyna gotowa do użytku: przez 300-2. W rozwiązaniach ŚT prowadzącej rozrachunek z dostawcą to 240-1 (w slajdach o rozrachunkach pojawia się też 202-1). Przez 080 — gdy wymaga montażu albo to budowa."
},
{
"t": "ST",
"q": "OT — przyjęcie maszyny do używania",
"w": [
"010-3",
"010"
],
"m": [
"300-2"
],
"e": "OT zamyka konto, na którym zbierano wartość: 300-2 przy zakupie gotowego ŚT, 080 przy budowie lub montażu."
},
{
"t": "ST",
"q": "Miesięczna amortyzacja maszyny",
"w": [
"400"
],
"m": [
"070-3",
"070"
],
"e": "Konto 010 zawsze pokazuje wartość początkową. Umorzenie gromadzi się na osobnym koncie korygującym 070; w bilansie 010 − 070."
},
{
"t": "ST",
"q": "Faktura sprzedaży ŚT — wartość netto",
"w": [
"240-2"
],
"m": [
"760-1"
],
"e": "ŚT to nie towar: należność 240-2, przychód 760-1 (PPO), VAT Ma 221-1."
},
{
"t": "ST",
"q": "LT — wyksięgowanie umorzenia sprzedanej maszyny",
"w": [
"070-3",
"070"
],
"m": [
"010-3",
"010"
],
"e": "Zdejmujemy dotychczasowe umorzenie z konta 010."
},
{
"t": "ST",
"q": "LT — wartość netto sprzedanej maszyny",
"w": [
"761-1"
],
"m": [
"010-3",
"010"
],
"e": "Reszta wartości na 010 po zdjęciu umorzenia = wartość netto → 761-1. Wynik = 760-1 − 761-1."
},
{
"t": "ST",
"q": "Materiały wydane na budowę magazynu",
"w": [
"080"
],
"m": [
"310"
],
"e": "Wszystko, co idzie na budowę, zbiera się na 080."
},
{
"t": "ST",
"q": "OT — przyjęcie zakończonej budowy magazynu",
"w": [
"010-2",
"010"
],
"m": [
"080"
],
"e": "OT zamyka konto 080."
},
{
"t": "ST",
"q": "Odsetki od kredytu inwestycyjnego za okres budowy (pobrane z rachunku)",
"w": [
"080"
],
"m": [
"130-1",
"130"
],
"e": "Do dnia przekazania odsetki zwiększają koszt wytworzenia (080), potem — 751-1. „Pobrane z rachunku” → 130-1, nie kasa."
},
{
"t": "ST",
"q": "Remont dachu — faktura usługi obcej, netto",
"w": [
"402"
],
"m": [
"202-1",
"202"
],
"e": "Remont przywraca stan pierwotny — usługi obce."
},
{
"t": "ST",
"q": "Otrzymanie maszyny w formie darowizny",
"w": [
"010-3",
"010"
],
"m": [
"840-2"
],
"e": "Darowizna ŚT — RMK przychodów 840-2, rozliczane równolegle z amortyzacją."
},
{
"t": "ST",
"q": "Odpis z tytułu trwałej utraty wartości maszyny",
"w": [
"761-2"
],
"m": [
"040"
],
"e": "Konto korygujące 040 (wykład o ŚT)."
},
{
"t": "ST",
"q": "Zakup maszyny wymagającej montażu — faktura netto",
"w": [
"080",
"300-2"
],
"m": [
"240-1",
"202-1"
],
"e": "Wg wykładu: Wn 080 / Ma 240-1."
},
{
"t": "ST",
"q": "Usługa montażu maszyny przed przyjęciem do używania — faktura netto",
"w": [
"080"
],
"m": [
"240-1",
"202-1"
],
"e": "Montaż zwiększa wartość początkową — zbiera się na 080."
},
{
"t": "ST",
"q": "Niskocenne krzesło biurowe (polityka: od razu w koszty)",
"w": [
"401"
],
"m": [
"202-1",
"202"
],
"e": "Niskocenne — zużycie materiałów 401."
},
{
"t": "ST",
"q": "Zapłata zobowiązania wobec dostawcy maszyny z rachunku",
"w": [
"240-1",
"202-1"
],
"m": [
"130-1",
"130"
],
"e": "Rozrachunek z dostawcą ŚT — 240-1."
},
{
"t": "ST",
"q": "Wpływ należności ze sprzedaży samochodu",
"w": [
"130-1",
"130"
],
"m": [
"240-2"
],
"e": "Należność ze sprzedaży ŚT — 240-2."
},
{
"t": "ST",
"q": "Likwidacja ŚT całkowicie umorzonego",
"w": [
"070-3",
"070"
],
"m": [
"010-3",
"010"
],
"e": "Umorzenie = wartość początkowa, więc 761-1 nie występuje."
},
{
"t": "ST",
"q": "Remont bieżący maszyny — usługa obca",
"w": [
"402"
],
"m": [
"202-1",
"202"
],
"e": "Remont przywraca stan pierwotny — koszt okresu."
},
{
"t": "ST",
"q": "Miesięczna amortyzacja budynku biurowego",
"w": [
"400"
],
"m": [
"070-2",
"070"
],
"e": "Umorzenie budynków — 070-2."
}
];
