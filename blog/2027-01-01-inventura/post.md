---
title: Kako evidentirati manjak i višak zaliha pri inventuri u Minku
description: Saznajte kako provesti inventuru u Minku, usporediti stvarno i evidentirano stanje zaliha te evidentirati manjak ili višak proizvoda.
permalink: /blog/inventura
canonical: /blog/inventura
image-url: img/inventura.jpg
image-title: Inventura zaliha u Minku. Evidentirano 28 komada, prebrojeno 27 komada, manjak jednog komada.
author-name: Megabit
author-image: /assets/img/authors/mink.svg
category: Vodiči
posted-on: 2027-01-01
read-time: 3 min
pinned: false
---

# Kako evidentirati manjak i višak zaliha pri inventuri u Minku

Stvarno stanje robe na skladištu ne mora se uvijek podudarati s količinama u poslovnoj evidenciji. Inventura vam omogućuje da utvrdite te razlike i uskladite stanje zaliha sa stvarnim količinama.

U Minku je dovoljno označiti prebrojene proizvode i unijeti njihove stvarne količine. Mink automatski izračunava manjak ili višak, a nakon potvrde inventure promjene su vidljive na skladišnim karticama proizvoda.

Pogledajmo kako to funkcionira na konkretnom primjeru.

## Provjera postojećeg stanja zaliha

Pretpostavimo da ste na skladištu imali 40 platnenih torbi. Nakon isporuke 12 torbi kupcu, evidentirano stanje iznosi 28 komada. Međutim, fizičkim prebrojavanjem utvrdili ste da na skladištu imate 27 torbi.

Prije pokretanja inventure otvorite **Skladište → Pregled zaliha** i provjerite datum u polju **Stanje na dan**. Ako imate više skladišta, odaberite ono u kojem ste prebrojali robu.

Klikom na naziv proizvoda možete otvoriti skladišnu karticu i provjeriti prethodne ulaze i izlaze robe. Ako utvrdite da neki dokument nije evidentiran, najprije provjerite taj dokument i ponovno usporedite stanje. Tako ćete izbjeći dvostruko evidentiranje istog izlaza robe.

## Unos stvarnog stanja proizvoda

Za evidentiranje rezultata inventure slijedite ove korake:

1. U **Pregledu zaliha** kliknite na **Inventura**.
2. Odaberite **Datum inventure**.
3. Pronađite proizvod prema šifri ili nazivu i označite ga.
4. U stupcu **Na stanju** provjerite evidentiranu količinu od 28 komada.
5. U stupac **Stvarno stanje** unesite prebrojenu količinu od 27 komada.

Mink automatski izračunava razliku između evidentiranog i stvarnog stanja. U našem primjeru u stupcu **Razlika** prikazuje se **−1 kom**, što predstavlja manjak jedne platnene torbe.

![Unos stvarnog stanja platnenih torbi i automatski izračun manjka u Minku](img/primjer-inventura.png)

Nije potrebno provesti inventuru svih proizvoda odjednom. Označite samo proizvode koje ste prebrojali, a stanje ostalih proizvoda ostat će nepromijenjeno.

Ako ste utvrdili da određenog proizvoda više nema na skladištu, označite ga i unesite stvarno stanje od nula komada.

## Kako Mink izračunava manjak i višak?

Razlika se izračunava automatski na temelju unesene stvarne količine. Ako je evidentirano stanje 28 komada, mogući su sljedeći rezultati:

| Stvarno stanje | Razlika | Rezultat |
| ---: | ---: | --- |
| 27 kom | −1 kom | Manjak jednog komada |
| 28 kom | 0 kom | Stanje se podudara |
| 30 kom | +2 kom | Višak od dva komada |

Kod evidentiranja viška provjerite i podatak u stupcu **Nabavna cijena (EUR)**.

Ispod popisa proizvoda prikazan je broj odabranih proizvoda te broj proizvoda kod kojih je utvrđen višak ili manjak. Ti brojevi predstavljaju broj proizvoda, a ne ukupnu količinu robe koja nedostaje ili je pronađena u višku.

## Potvrda inventure i pregled promjena zaliha

Nakon što unesete stvarne količine i provjerite izračunate razlike, kliknite na **Potvrdi inventuru**. U prozoru za potvrdu provjerite poslovnicu, datum i broj odabranih proizvoda te potvrdite inventuru.

Rezultat možete provjeriti na skladišnoj kartici proizvoda, kojoj pristupate klikom na naziv proizvoda u **Pregledu zaliha**.

![Skladišna kartica platnenih torbi nakon evidentiranja manjka pri inventuri](img/primjer-kartica.png)

Na skladišnoj kartici vidljive su sve promjene količine:

- [Početno stanje](/blog/pocetno-stanje-zaliha): 40 komada.
- Račun otpremnica: izlaz 12 komada, nakon kojeg je stanje 28 komada.
- Višak-Manjak: izlaz jednog komada utvrđenog inventurom.

Novo stanje zaliha iznosi **27 komada** i odgovara stvarnoj količini robe na skladištu.

Na taj način Mink omogućuje usklađivanje zaliha sa stvarnim stanjem, uz preglednu evidenciju svih promjena na skladišnoj kartici proizvoda.
