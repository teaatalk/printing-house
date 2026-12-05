import * as express from "express"
import UserModel from '../models/user'
import ProductModel from '../models/product'
import CategoryModel from '../models/category'
import ProcurementModel from '../models/procurment'
import BidModel from '../models/bid'
import OrderModel from '../models/order'

export class PrinterController{
    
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
    
    updateProfile = (req:express.Request, res:express.Response)=>{
        const data = req.body

        const updateData:any = {
            firstname: data.firstname,
            lastname: data.lastname,
            phonenumber: data.phonenumber,
            email: data.email,
            type: data.type,
            institutionname:data.institutionname,
            address:data.address,
            city:data.city,
            institutionId: data.institutionId,
            taxId: data.taxId
        }

        if(req.file){
            updateData.profilepicture = req.file.filename
        }

        UserModel.findOneAndUpdate(
            {username:data.username},
            {$set: updateData},
            {new: true}
        ).then((updatedUser)=>{
            if(!updatedUser){
                return res.status(404).json({message:'Profil za izmjenu nije pronadjen.'})
            }
            res.json({message: 'Profil su uspjesno promijenjen'})
        }).catch((err)=>{
            console.error(err)
            res.status(500).json({message:'Greska pri azuriranju profila'})
            })
    }

    getProducts=(req:express.Request, res:express.Response)=>{
        const username = req.query.username
    
            UserModel.findOne({username:username})
                .then(user=>{
                   if(!user){
                    return res.status(404).json({message:'Korisnik kome pripadaju proizvodi nije pronadjen'})
                   }
                    ProductModel.find({ printHouseId: user._id })
                        .then(data=>{
                            const products=data
                            res.json(products)
                        })
                })
                .catch(err=>{
                     res.status(500).json({message:'Greska pri pretrazi'})
                })
    }

    getCategories=(req:express.Request, res:express.Response)=>{
        CategoryModel.find({})
            .then(cat => {
            res.json(cat);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: 'Greška pri povlačenju kategorija' });
        });
        
    }

    getNextProductCode=(req:express.Request, res:express.Response)=>{
        const printHouseId = req.query.printHouseId;
        ProductModel.find({ code: /^PR-\d{3}$/, printHouseId:printHouseId})
        .sort({ code: -1 })
        .limit(1)
        .then((products) => {
            let nextNumber = 1
            if (products.length > 0 && products[0].code) {
                const lastCode = products[0].code
                const lastNumber = parseInt(lastCode.split('-')[1])
                nextNumber = lastNumber + 1
            }
            const nextCode = `PR-${String(nextNumber).padStart(3, '0')}`
            res.json({ code: nextCode })
        })
        .catch(err => {
            res.status(500).json({ message: 'Greška pri generisanju šifre proizvoda' })
        })
    }

    addProduct=(req:express.Request, res:express.Response)=>{
        const data= req.body
        //const pictureUrl= req.body.picture

        ProductModel.findOne({code:data.code, printHouseId:data.printHouseId})
            .then(exists=>{
                if(exists){
                    return res.status(409).json({ field: 'code', message: 'Šifra proizvoda je već zauzeta' })
                }
                
                let printServices:any[]=[]
                let colors:string[]=[]
                try{
                    colors=JSON.parse(data.availableColors || [])
                } catch(e){
                    return res.status(400).json({message:'Nevalidan format boja'})
                }

                try{
                    printServices=JSON.parse(data.printServices || [])

                    /*
                    printServices = printServices.map((service: any) => {
                        if (service._id === "" || service._id === null) {
                                delete service._id;
                        }
                        return service;
                    });*/
                } catch(e){
                    return res.status(400).json({message:'Nevalidan format usluga stampe'})
                }

                if(!printServices || printServices.length==0){
                    return res.status(400).json({message: 'Proizvod mora da ima navedenu bar jednu uslugu štampe'})
                }

                if(!colors || colors.length==0){
                    colors.push('Bijela')
                }

                const pictureUrl = req.file ? req.file.filename : ''
                
                const newProduct = new ProductModel({
                    code: data.code,
                    name: data.name,
                    description: data.description,
                    category: data.category,
                    subcategory: data.subcategory,
                    unitPrice: parseFloat(data.unitPrice),
                    quantity: parseInt(data.quantity,10),
                    availableColors: colors,
                    printServices: printServices,
                    printHouseId: data.printHouseId,
                    pictureURL: pictureUrl,
                    status:'aktivan'
                })

                newProduct.save()
                    .then(()=>{
                        res.status(201).json({message:'Proizvod uspjesno dodat'})
                    })
                    .catch((err)=>{
                        console.error('Greška pri Mongoose save():', err);
                        res.status(500).json({message:'Greska pri cuvanju proizvoda'})
                    })
            })
            .catch((err)=>{
                console.error('Greška pri findOne():', err);
                res.status(500).json({message:'Greska pri provjeri sifre proizvoda'})
            })
    }

    updateQuantity=(req:express.Request, res:express.Response)=>{
        const { id, quantity, status } = req.body;

        ProductModel.findByIdAndUpdate(
            id,
            {$set:{quantity:quantity, status:status}},
            {new:true}
        )
        .then((update)=>{
            if(!update){
                return res.status(404).json({message:'Proizvod nije pronadjen'})
            }
            res.status(201).json({message:'Kolicina uspjesno promijenjena'})
        })
        .catch((err)=>{
            res.status(500).json({message:'Greska pri azuriranju u bazi'})
        })
    }

    getActiveProcurements = (req: express.Request, res: express.Response) => {
        console.log('Server vreme sada:', new Date())
        ProcurementModel.find({ status: 'active', expiresAt: { $gt: new Date() } })
        .then(procurements => { res.json(procurements) })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi licitacija' }) })
    }

    submitBid = (req: express.Request, res: express.Response) => {
    const { procurementId, printerUsername, printerName, items } = req.body
 
    BidModel.findOne({ procurementId: procurementId, printerUsername: printerUsername })
        .then((existingBid) => {
            if (existingBid) {
                return res.status(409).json({ message: 'Već ste poslali ponudu za ovu javnu nabavku' })
            }
 
            const totalAmount = items.reduce((sum: number, i: any) => sum + (i.unitPrice * i.quantity), 0)
 
            const newBid = new BidModel({
                procurementId: procurementId,
                printerUsername: printerUsername,
                printerName: printerName,
                items: items,
                totalAmount: totalAmount
            })
 
            newBid.save()
                .then(() => { res.status(201).json({ message: 'Ponuda uspješno poslata' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri slanju ponude' }) })
        })
        .catch(err => {
            res.status(500).json({ message: 'Greška pri provjeri postojećih ponuda' })
        })
    }

    updateOrderStatus = (req: express.Request, res: express.Response) => {
    const { orderId, newStatus } = req.body
 
    let expectedNext = ''
    if (newStatus === 'u štampi') expectedNext = 'naručeno'
    if (newStatus === 'isporučeno') expectedNext = 'u štampi'
 
    OrderModel.findById(orderId)
        .then(order => {
            if (!order) {
                return res.status(404).json({ message: 'Narudžbina nije pronađena' })
            }
            if (order.status !== expectedNext) {
                return res.status(400).json({ message: 'Nedozvoljena promjena statusa' })
            }
 
            order.status = newStatus
            order.save()
                .then(() => { res.json({ message: 'Status uspešno ažuriran' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju statusa' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi narudžbine' }) })
    }

    getOrders = (req: express.Request, res: express.Response) => {
        const username = req.query.username;

        OrderModel.find({ printerUsername: username })
        .sort({ createdAt: -1 })
        .then((orders) => {
            if (orders.length === 0) {
                return res.json([])
            }

            const rezultat: any[] = []
            let completed = 0

            orders.forEach((order: any, index: number) => {
                UserModel.findOne({ username: order.clientUsername })
                    .then((user) => {
                        const clientName = user
                            ? (user.type === 'client_p' ? user.institutionname : `${user.firstname} ${user.lastname}`)
                            : order.clientUsername
                        const clientType = user ? user.type : ''

                        rezultat[index] = { ...order.toObject(), clientName, clientType }
                        completed++
                        if (completed === orders.length) {
                            res.json(rezultat)
                        }
                    })
            })
        })
        .catch(err => {
            res.status(500).json({ message: 'Greška pri pretrazi narudzbina' })
        })
}    

}