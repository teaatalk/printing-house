import mongoose from "mongoose";

const Schema = mongoose.Schema;

let Korisnik= new Schema({
    kor_ime:String,
    lozinka:String,
    ime:String,
    prezime:String,
    mejl:String,
    tip:String
})

export default mongoose.model('KorisnikModel', Korisnik, 'korisnici');