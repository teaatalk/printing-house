export class Kupovina {
    kupac=''
    kolicina=0
    velicina=''
}

export class Komentar {
    kupac=''
    tekst=''
    status=''
}

export class Proizvod {
    id=0
    naziv=''
    opis=''
    kupovine:Kupovina[]=[]
    komentari:Komentar[]=[]
}
