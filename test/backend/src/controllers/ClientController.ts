import * as express from "express"
import UserModel from '../models/user'
import OrderModel from '../models/order'
import ProductModel from '../models/product'
import ProcurementModel from '../models/procurment'
import BidModel from '../models/bid'
import { sendMail } from '../utils/mailer'

export class ClientController{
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

    getOrders = (req: express.Request, res: express.Response) => {
        const username = req.query.username;
        OrderModel.find({ clientUsername: username })
            .then(orders => {
                res.json(orders);
         })
            .catch(err => {
             res.status(500).json({ message: 'Greška pri pretrazi narudzbina' });
         });
    }

    getActiveCategories = (req: express.Request, res: express.Response) => {
            ProductModel.distinct('category', { status: 'aktivan', quantity: { $gt: 0 } })
                .then(categories => {
                    res.json(categories)
                })
                .catch(err => {
                    res.status(500).json({ message: 'Greška pri pretrazi kategorija' })
                })
    }
    
    getProductsInStock=(req: express.Request, res: express.Response)=>{
        let searchName = req.query.name as string;
        let searchCategory = req.query.category as string;

        let query: any = { quantity: { $gt: 0 } };

        if (searchName) {
            query.name = { $regex: searchName, $options: 'i' };
        }
        
        if (searchCategory) {
            query.category = searchCategory;
        }

        ProductModel.find(query)
            .then(products => {
                res.json(products);
            })
            .catch(err => {
                res.status(500).json(err);
            });
    }

    confirmOrders = (req: express.Request, res: express.Response) => {
    const { orders } = req.body

    OrderModel.insertMany(orders)
        .then(() => {
            res.status(201).json({ message: 'Fakture uspešno kreirane' })
        })
        .catch(err => {
            console.error(err) 
            res.status(500).json({ message: 'Greška pri čuvanju faktura' })
        })
    }

    createProcurement = (req: express.Request, res: express.Response) => {
        const { clientUsername, items } = req.body
 
        const newProcurement = new ProcurementModel({
            clientUsername: clientUsername,
            items: items,
            status: 'active',
            expiresAt: new Date(Date.now() + 10 * 60 * 1000)
        })
 
        newProcurement.save()
            .then(() => {
                res.status(201).json({ message: 'Javna nabavka uspješno otvorena' })
 
                UserModel.find({ type: 'printer', status: 'approved' })
                    .then(printers => {
                        printers.forEach(p => {
                            if (p.email) {
                                sendMail(
                                    p.email,
                                    'Nova javna nabavka',
                                    `Otvorena je nova javna nabavka od klijenta ${clientUsername}. Rok za ponude: 10 minuta.`
                                ).catch((err: any) => console.log('Email nije poslat:', err))
                            }
                        })
                    })
            })
            .catch(err => {
                console.error(err)
                res.status(500).json({ message: 'Greška pri otvaranju javne nabavke' })
            })
    }
 
    getMyProcurements = (req: express.Request, res: express.Response) => {
        const username = req.query.username
        //console.log('GET MY PROCUREMENTS POZVAN, username:', username)
 
        ProcurementModel.find({ clientUsername: username, status: 'active', expiresAt: { $lt: new Date() } })
            .then(expired => Promise.all(expired.map(proc => this.closeProcurement(proc))))
            .then(() => ProcurementModel.find({ clientUsername: username }).sort({ createdAt: -1 }))
            .then(all => { res.json(all) })
            .catch(err => {
                console.error(err)
                res.status(500).json({ message: 'Greška pri pretrazi javnih nabavki' })
            })
    }
 
    private closeProcurement(procurement: any): Promise<any> {
    return BidModel.find({ procurementId: procurement._id })
        .then((bids): Promise<any> => {
            //console.log('BIDS ZA OVU NABAVKU:', bids.length)  
            //console.log('PROCUREMENT ITEMS:', procurement.items)
            const validBids = bids.filter((bid: any) =>
                procurement.items.every((reqItem: any) => {
                    const match = bid.items.find((bi: any) => bi.productName === reqItem.productName)
                    return match && match.availableQuantity >= reqItem.quantity
                })
            )
            console.log('VALID BIDS:', validBids.length)
            if (validBids.length === 0) {
                return ProcurementModel.updateOne({ _id: procurement._id }, { status: 'closed' })
            }

            const winner = validBids.reduce((min: any, b: any) => b.totalAmount < min.totalAmount ? b : min)

            const orderItems = winner.items.map((bidItem: any) => {
                const reqItem = procurement.items.find((ri: any) => ri.productName === bidItem.productName)
                return {
                    productId: bidItem.matchedProductId,   
                    productName: bidItem.productName,
                    quantity: reqItem ? reqItem.quantity : 0, 
                    additionalPrice: 0,
                    unitPrice: bidItem.unitPrice,
                    lineTotal: bidItem.unitPrice * (reqItem ? reqItem.quantity : 0)
                }
            })

            const newOrder = new OrderModel({
                clientUsername: procurement.clientUsername,
                printerUsername: winner.printerUsername,
                printerName: winner.printerName,
                items: orderItems,
                totalAmount: winner.totalAmount,
                status: 'u štampi'
            })

            return Promise.all([
                newOrder.save(),
                ProcurementModel.updateOne({ _id: procurement._id }, { status: 'closed', winnerUsername: winner.printerUsername })
            ])
        })
    }

    getArchive = (req: express.Request, res: express.Response) => {
    const username = req.query.username
 
    OrderModel.find({ clientUsername: username, status: { $in: ['isporučeno', 'primljeno'] } })
        .sort({ createdAt: -1 })
        .then(orders => {
            const flattened: any[] = []
            orders.forEach((order: any) => {
                order.items.forEach((item: any) => {
                    flattened.push({
                        orderId: order._id,
                        productId: item.productId,
                        productName: item.productName,
                        quantity: item.quantity,
                        printerName: order.printerName,
                        printerUsername: order.printerUsername,
                        createdAt: order.createdAt,
                        status: order.status
                    })
                })
            })
            res.json(flattened)
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi arhive' }) })
}
 
markReceived = (req: express.Request, res: express.Response) => {
    const { orderId } = req.body
 
    OrderModel.findById(orderId)
        .then(order => {
            if (!order) {
                return res.status(404).json({ message: 'Narudžbina nije pronađena' })
            }
            if (order.status !== 'isporučeno') {
                return res.status(400).json({ message: 'Narudžbina još uvek nije isporučena' })
            }
 
            order.status = 'primljeno'
            order.save()
                .then(() => { res.json({ message: 'Proizvod označen kao primljen' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju statusa' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi narudžbine' }) })
}
 
addReaction = (req: express.Request, res: express.Response) => {
    const { productId, username, type } = req.body
 
    if (type !== 'like' && type !== 'dislike') {
        return res.status(400).json({ message: 'Nevalidan tip reakcije' })
    }
 
    ProductModel.findById(productId)
        .then(product => {
            if (!product) {
                return res.status(404).json({ message: 'Proizvod nije pronađen' })
            }
 
            const existingIndex = product.reactions.findIndex((r: any) => r.username === username)
 
            if (existingIndex !== -1) {
                const existing = product.reactions[existingIndex]
                if (existing.type === type) {
                    product.reactions.splice(existingIndex, 1)
                } else {
                    existing.type = type
                }
            } else {
                product.reactions.push({ username, type })
            }
 
            product.likesCount = product.reactions.filter((r: any) => r.type === 'like').length
            product.dislikesCount = product.reactions.filter((r: any) => r.type === 'dislike').length
 
            product.save()
                .then(() => {
                    res.json({
                        message: 'Reakcija ažurirana',
                        likesCount: product.likesCount,
                        dislikesCount: product.dislikesCount
                    })
                })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju reakcije' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi proizvoda' }) })
}
 
addComment = (req: express.Request, res: express.Response) => {
    const { productId, username, text } = req.body
 
    if (!text || text.trim() === '') {
        return res.status(400).json({ message: 'Komentar ne sme biti prazan' })
    }
 
    ProductModel.findById(productId)
        .then(product => {
            if (!product) {
                return res.status(404).json({ message: 'Proizvod nije pronađen' })
            }
 
            product.comments.push({ username, text, createdAt: new Date() })
 
            product.save()
                .then(() => { res.status(201).json({ message: 'Komentar dodat' }) })
                .catch(err => { res.status(500).json({ message: 'Greška pri čuvanju komentara' }) })
        })
        .catch(err => { res.status(500).json({ message: 'Greška pri pretrazi proizvoda' }) })
}

getProductDetails = (req: express.Request, res: express.Response) => {
    const id = req.query.id as string;
    const username = req.query.username as string;

    ProductModel.findById(id)
        .then(product => {
            if (!product) {
                return res.status(404).json({ message: 'Proizvod nije pronađen' });
            }

            UserModel.findOne({ _id: product.printHouseId })
                .then(printer => {
                    if (!printer) {
                        return res.status(404).json({ message: 'Štamparija nije pronađena' });
                    }

                    const myReaction = product.reactions.find((r: any) => r.username === username)

                    res.json({
                        product,
                        printer,
                        myReaction: myReaction ? myReaction.type : null
                    });
                })
                .catch(err => {
                    res.status(500).json({ message: 'Greška pri traženju štamparije' });
                });
        })
        .catch(err => {
            res.status(500).json({ message: 'Greška pri dohvatanju detalja o proizvodu' });
        });
 }
 
    
}