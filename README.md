# Printing House

Veb sistem koji služi kao platforma za štamparije. Omogućava klijentima (fizičkim i pravnim licima) da pretražuju i naručuju štampane proizvode, štamparima da upravljaju ponudom i narudžbinama, a administratoru da upravlja korisnicima i kategorijama.

Projekat je izrađen u okviru predmeta **Programiranje internet aplikacija** na Elektrotehničkom fakultetu Univerziteta u Beogradu (školska 2025/26). Potpun tekst zadatka nalazi se u fajlu [PROJEKAT.md](PROJEKAT.md).

> **Status: u izradi.** CSS još nije sređen i izgled aplikacije nije finalan. Radi se na ispravljanju bagova.

## Sadržaj

- [Funkcionalnosti](#funkcionalnosti)
- [Tehnologije](#tehnologije)
- [Struktura projekta](#struktura-projekta)
- [Pokretanje](#pokretanje)
- [Poznata ograničenja](#poznata-ograničenja)

## Funkcionalnosti

### Neregistrovani korisnik
- Početna strana sa brojem registrovanih štamparija i TOP 5 proizvoda po broju „sviđanja“.
- Pretraga proizvoda po nazivu i/ili kategoriji, sortiranje rezultata po nazivu.
- Strana sa detaljima proizvoda i galerijom slika.

### Klijent (fizičko i pravno lice)
- Registracija uz odobrenje administratora, prijava, pregled i izmena profila (uključujući profilnu sliku).
- Pretraga proizvoda sa proširenim detaljima: cena, boja, vrste štampe i dodatne cene.
- Priprema proizvoda i elektronska korpa; porudžbina formira jednu fakturu po štampariji.
- Pregled narudžbina i statusa: „naručeno“ → „u štampi“ → „isporučeno“ → „primljeno“.
- Arhiva primljenih proizvoda sa ocenjivanjem („sviđanje“/„nesviđanje“) i komentarima.
- Pravna lica: javne nabavke sa licitacijom od 10 minuta; pobeđuje najniža ukupna ponuda.

### Štampar
- Registracija uz odobrenje administratora, prijava, pregled i izmena profila.
- Dodavanje proizvoda i dodatnih usluga u unapred definisane kategorije, ažuriranje količina.
- Obrada porudžbina fizičkih lica (promena statusa).
- Slanje ponuda za javne nabavke pravnih lica.

### Administrator
- Posebna, javno nevidljiva ruta za prijavu.
- Pregled, izmena i brisanje svih korisničkih naloga.
- Odobravanje i odbijanje zahteva za registraciju.
- Upravljanje kategorijama i potkategorijama proizvoda.

## Tehnologije

| Sloj | Tehnologija |
|------|-------------|
| Frontend | Angular, TypeScript, CSS |
| Backend | Node.js, TypeScript |
| Baza podataka | _dopuniti (npr. MongoDB)_ |

## Struktura projekta

```
.
├── PROJEKAT.md              # tekst zadatka
├── slike/                   # slike proizvoda i podrazumevana profilna slika
└── test/
    ├── backend/             # serverski deo (kontroleri, rute, modeli)
    │   └── src/
    ├── src/                 # Angular aplikacija (komponente, servisi, modeli)
    └── probnaBaza.bids.json # probni podaci
```

## Pokretanje

> Komande ispod su okvirne. Proveriti nazive skripti u `package.json` fajlovima.

**Backend**

```bash
cd test/backend
npm install
npm start
```

**Frontend**

```bash
cd test
npm install
ng serve
```

Aplikacija je zatim dostupna na `http://localhost:4200`.

## Poznata ograničenja

- Izgled (CSS) nije završen i nije potpuno responzivan.
- Poznati bagovi su u procesu ispravljanja.
- Plaćanje nije deo osnovnih funkcionalnosti i nije implementirano.
