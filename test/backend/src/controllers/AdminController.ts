import * as express from "express"
import UserModel from '../models/user'
import { json } from "node:stream/consumers"
import CategoryModel from '../models/category'

export class AdminController{

    getUsersByStatus =(req:express.Request, res:express.Response)=>{
        const status = req.query.status

        if(!status || status ==''){
            return res.status(400).json({message:'Mora se proslijediti status korisnika za pretragu'})
        }

        UserModel.find({status:status})
            .then(users=>{
                res.json(users)
            })
            .catch(err=>{
                res.status(500).json({message:'Greska pri pretrazi korisnika'})
            })
    }

    getUser = (req:express.Request, res:express.Response)=>{
        const username = req.query.username

        UserModel.findOne({username:username})
            .then(user=>{
                res.json(user)
            })
            .catch(err=>{
                 res.status(500).json({message:'Greska pri pretrazi korisnika'})
            })
    }

    updateUser = (req:express.Request, res:express.Response)=>{
        const data = req.body
        const oldUsername = data.oldUsername

        UserModel.findOne({username:data.newUsername})
            .then((user)=>{
                if(user && user.username!=oldUsername){
                    return res.status(409).json({field: 'username', message: 'Korisnicko ime je vec zauzeto'})
                }

                UserModel.findOne({email:data.email})
                    .then((email)=>{
                        if(email && email.username!=oldUsername){
                            return res.status(409).json({field:'email', message:'Email je vec prethodno registrovan'})
                        }

                        const updateData: any = {
                            username: data.newUsername,
                            firstname: data.firstname,
                            lastname: data.lastname,
                            phonenumber: data.phonenumber,
                            email: data.email,
                            type: data.type
                        }

                        if (data.type =='client_p' || data.type == 'printer'){
                            updateData.institutionname=data.institutionname
                            updateData.address=data.address
                            updateData.city=data.city
                            updateData.institutionId= data.institutionId
                            updateData.taxId = data.taxId
                        }

                        if(req.file){
                            updateData.profilepicture = req.file.filename
                        }

                        UserModel.findOneAndUpdate(
                            {username:oldUsername},
                            {$set: updateData},
                            {new: true}
                        )
                        .then((updatedUser)=>{
                            if(!updatedUser){
                                return res.status(404).json({message:'Korisnik za update nije pronadjen.'})
                            }
                            res.json({message: 'Podaci su uspjesno promijenjeni'})
                        })
                        .catch((err)=>{
                            console.error(err)
                            res.status(500).json({message:'Greska pri azuriranju korisnika'})
                        })
                    })
                    .catch((err)=>{
                        res.status(500).json({message:'Greska pri provjeri emaila'})
                    })
            })
            .catch((err)=>{
                res.status(500).json({message:'Greska pri provjeri usernamea'})
            })

    }

    deleteUser = (req:express.Request, res:express.Response)=>{
        const username = req.body.username

        //console.log('DELETE username:', username)

        UserModel.findOneAndDelete({username:username})
            .then(result=>{
                if(!result){
                    return res.status(404).json({message:'Korisnik za brisanje nije pronadjen.'})
                }
               return res.status(200).json({message:'Korisnik uspjesno obrisan'})
            })
            .catch(err=>{
                res.status(500).json({message:'Greska pri brisanju korisnika'})
            })
    }

    approveUser=(req:express.Request, res:express.Response)=>{
        const username= req.body.username

        UserModel.findOneAndUpdate(
            {username:username},   // ISPRAVLJENO - findOneAndUpdate PRIHVATA filter objekat
            {$set:{status:'approved'}},
            {new:true}
        )
         .then(user=>{
            if(!user){
                return res.status(404).json({message:'Korisnik nije pronadjen'})
            }
            res.status(200).json({message:'Korisnicki nalog je odobren'})
        })
        .catch(err=>{
            res.status(500).json({message:'Greska pri odobravanju korisnika'})
        })
    }

    rejectUser=(req:express.Request, res:express.Response)=>{
        const username= req.body.username

        UserModel.findOneAndUpdate(   // ISPRAVLJENO
            {username:username},
            {$set:{status:'rejected'}},
            {new:true}
        )
         .then(user=>{
            if(!user){
                return res.status(404).json({message:'Korisnik nije pronadjen'})
            }
            res.status(200).json({message:'Zahtjev za registraciju je odbijen'})
        })
        .catch(err=>{
            res.status(500).json({message:'Greska pri odbijanju zahtjeva za registraciju'})
        })
    }

    rejectUser2=(req:express.Request, res:express.Response)=>{
        const username= req.body.username

        UserModel.findOneAndDelete({username:username})
            .then(result=>{
                if(!result){
                    return res.status(404).json({message:'Korisnik za brisanje nije pronadjen.'})
                }
               return res.status(200).json({message:'Korisnik uspjesno obrisan'})
            })
            .catch(err=>{
                res.status(500).json({message:'Greska pri brisanju korisnika'})
            })
    }


getCategories = (req: express.Request, res: express.Response) => {
    CategoryModel.find({})
        .then(categories => { res.json(categories) })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi kategorija' }) })
}

addCategory = (req: express.Request, res: express.Response) => {
    const { tittle } = req.body

    if (!tittle || tittle.trim() === '') {
        return res.status(400).json({ message: 'Naziv kategorije ne sme biti prazan' })
    }

    CategoryModel.findOne({ tittle: tittle })
        .then(exists => {
            if (exists) {
                return res.status(409).json({ message: 'Kategorija sa tim nazivom već postoji' })
            }

            const newCategory = new CategoryModel({
                tittle: tittle,
                subcategory: []
            })

            newCategory.save()
                .then(() => { res.status(201).json({ message: 'Kategorija uspešno dodata' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju kategorije' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri proveri kategorije' }) })
}

addSubcategory = (req: express.Request, res: express.Response) => {
    const { categoryId, subcategoryName } = req.body

    if (!subcategoryName || subcategoryName.trim() === '') {
        return res.status(400).json({ message: 'Naziv potkategorije ne sme biti prazan' })
    }

    CategoryModel.findById(categoryId)
        .then(category => {
            if (!category) {
                return res.status(404).json({ message: 'Kategorija nije pronađena' })
            }

            if (category.subcategory.includes(subcategoryName)) {
                return res.status(409).json({ message: 'Ta potkategorija već postoji u ovoj kategoriji' })
            }

            category.subcategory.push(subcategoryName)
            category.save()
                .then(() => { res.status(201).json({ message: 'Potkategorija uspešno dodata' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju potkategorije' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi kategorije' }) })
}
    

    

}