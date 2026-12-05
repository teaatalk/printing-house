import express from "express"
import { uploadProfile, uploadProduct } from "../middleware/upload";
import { PrinterController } from "../controllers/PrinterController";

const printerRouter = express.Router();

printerRouter
    .route('/getUser')
    .get((req,res)=> new PrinterController().getUser(req,res))

printerRouter
    .route('/updateProfile')
    .put(uploadProfile.single('profilepicture'),(req,res)=> new PrinterController().updateProfile(req,res))

printerRouter
    .route('/getProducts')
    .get((req,res)=>new PrinterController().getProducts(req,res))

printerRouter
    .route('/getCategories')
    .get((req,res)=> new PrinterController().getCategories(req,res))

printerRouter
    .route('/getNextProductCode')
    .get((req,res)=>new PrinterController().getNextProductCode(req,res))

printerRouter
    .route('/addProduct')
    .post(uploadProduct.single('picture'),(req,res)=> new PrinterController().addProduct(req,res) )

printerRouter
    .route('/updateQuantity')
    .put((req,res)=>new PrinterController().updateQuantity(req, res))

printerRouter
    .route('/activeProcurements')
    .get((req,res)=> new PrinterController().getActiveProcurements(req,res))

printerRouter
    .route('/submitBid')
    .post((req,res)=> new PrinterController().submitBid(req,res))

printerRouter
    .route('/getOrders')
    .get((req,res)=> new PrinterController().getOrders(req,res))

printerRouter
    .route('/updateOrderStatus')
    .put((req,res)=>new PrinterController().updateOrderStatus(req, res))
    
export default printerRouter 