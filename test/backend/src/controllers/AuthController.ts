import * as express from "express"
import UserModel from '../models/user'
import * as bcrypt from 'bcrypt';

export class AuthController{
    login = (req:express.Request, res:express.Response)=>{
            let username = req.body.username;
            let password = req.body.password;

            if (!username || !password) {
                return res.status(400).json({ message: 'Nisu uneti svi podaci' });
            }

            UserModel.findOne({'username':username})
                .then(user=>{
                    if(!user){
                        return res.status(404).json({message:'Ne postoji nalog sa ovim korisnickim imenom'})
                    }
                    if(user.status=='pending'){
                        return res.status(403).json({message:'Nalog jos uvijek nije odobren od strane admina.'})
                    }
                    bcrypt.compare(password, user.password!)
                        .then(match=>{
                            if(match){
                                res.status(200).json(user)
                            }
                            else{
                                res.status(401).json({message:'Pogresna podaci'})
                            }
                        })
                        .catch(err=>res.status(500).json({message:'Neuspjelo uporedjivanje lozinke'}))
                })
                .catch(err=>res.status(500).json({message:'Nije uspjelo trazenje korisnika sa datim usernamemom'}))

        }
    
        getUser=(req:express.Request, res:express.Response)=>{
            let username=req.body.username
    
            UserModel.findOne({'username':username})
                .then(korisnik=>{
                    res.json(korisnik)
                })
                .catch(err=>{
                    console.log(err)
                    res.json(null)
                })
        }
    
        getAllUsers=(req:express.Request, res:express.Response)=>{
            UserModel.find({})
            .then(korisnici=>
                {
                    res.json(korisnici)
                }
            ).catch(err=>{
                console.log(err)
                res.json(err)
            })
        }

        register = (req:express.Request, res:express.Response)=>{
            const data = req.body
            const ppname = req.file ?  req.file.filename : 'default_profile_image.jpg';

            console.log('req.file:', req.file)
            console.log('ppname:', ppname)

            UserModel.findOne({username:data.username})
             .then((user)=>{
                    if(user){
                        res.status(409).json({field: 'username', message:'Korisnicko ime je zauzeto'})
                    } else{
                        UserModel.findOne({email:data.email})
                        .then((emailU)=>{
                                if(emailU){
                                    res.status(409).json({ field: 'email', message:'Email je vec prethodno registrovan'})
                                }
                                else{
                                        bcrypt.hash(data.password,10)
                                        .then((hashedpass)=>{
                                            const newUser = new UserModel({
                                                username:data.username,
                                                password:hashedpass,
                                                firstname:data.firstname,
                                                lastname:data.lastname,
                                                phonenumber: data.phonenumber,
                                                email: data.email,
                                                profilepicture: ppname,
                                                address: data.address ,
                                                city:data.city,
                                                institutionname: data.companyname,
                                                institutionId: data.companyId,
                                                taxId: data.taxId,
                                                status:'pending',
                                                type:data.type
                                            })

                                            newUser.save()
                                        .then(()=>{
                                            res.json({message:'Zahtjev za registraciju je poslat i ceka na odobrenje'})
                                        })
                                        .catch((err)=>{
                                            res.json({message:'Greska pri registraciji'})
                                         })
                                        })
                                        .catch((err)=>{
                                            res.json({message:'Greska pri hesiranju lozinke'})
                                        })
                                    
                                }
                        })
                        .catch((err)=>{
                            res.status(410).json({message:'Greska pri provjeri email-a'})
                        })
                    }
                })
                .catch((err)=>{
                    res.status(410).json({message:'Greska pri provjeri korisnickog imena'})
                })
        }
}