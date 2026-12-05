import * as express from "express"
import UserModel from '../models/user'
import ProductModel from '../models/product'
import CategoryModel from '../models/category'

export class IndexController{

    getPrinterCount = (req: express.Request, res: express.Response) => {
        UserModel.countDocuments({ type: 'printer', status: 'approved' })
            .then(count => {
                res.json({ count })
            })
            .catch(err => {
                res.status(500).json({ message: 'Greška pri brojanju štamparija' })
            })
    }
 
    getTopProducts = (req: express.Request, res: express.Response) => {
        ProductModel.find({ status: 'aktivan', quantity: { $gt: 0 } })
            .sort({ likesCount: -1 })
            .limit(5)
            .then(products => {
                res.json(products)
            })
            .catch(err => {
                res.status(500).json({ message: 'Greška pri pretrazi top proizvoda' })
            })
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

    searchProducts = (req: express.Request, res: express.Response) => {
        const name = req.query.name as string
        const category = req.query.category as string
 
        const filter: any = { status: 'aktivan', quantity: { $gt: 0 } }
 
        if (name) {
            filter.name = { $regex: name, $options: 'i' }   // case-insensitive pretraga po delu naziva
        }
        if (category) {
            filter.category = category
        }
 
        ProductModel.find(filter)
            .then(products => {
                res.json(products)
            })
            .catch(err => {
                res.status(500).json({ message: 'Greška pri pretrazi proizvoda' })
            })
    }

    getProductDetails = (req: express.Request, res: express.Response) => {
        const id = req.query.id as string;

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

                    res.json({ product, printer });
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