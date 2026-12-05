import express from "express"
import { uploadProfile, uploadProduct } from "../middleware/upload";
import { ClientController } from "../controllers/ClientController";



const clientRouter = express.Router();

clientRouter
    .route('/getUser')
    .get((req,res)=> new ClientController().getUser(req,res))

clientRouter
    .route('/updateProfile')
    .put(uploadProfile.single('profilepicture'),(req,res)=> new ClientController().updateProfile(req,res) )

clientRouter
    .route('/getOrders')
    .get((req,res)=> new ClientController().getOrders(req,res))

clientRouter
    .route('/getActiveCategories')
    .get((req, res) => new ClientController().getActiveCategories(req, res))

clientRouter
    .route('/getProductsInStock')
    .get((req, res) => new ClientController().getProductsInStock(req, res));

clientRouter
    .route('/getProductDetails')
    .get((req,res)=>new ClientController().getProductDetails(req,res))

clientRouter
    .route('/confirmOrders')
    .post((req,res)=> new ClientController().confirmOrders(req,res))

clientRouter
    .route('/createProcurement')
    .post((req,res)=> new ClientController().createProcurement(req,res))

clientRouter
    .route('/getMyProcurements')
    .get((req,res)=> new ClientController().getMyProcurements(req,res))

clientRouter.
    route('/getArchive').
    get((req,res)=> new ClientController().getArchive(req,res))

clientRouter
    .route('/markReceived')
    .put((req,res)=> new ClientController().markReceived(req,res))

clientRouter
    .route('/addReaction')
    .post((req,res)=> new ClientController().addReaction(req,res))

clientRouter
    .route('/addComment')
    .post((req,res)=> new ClientController().addComment(req,res))

export default clientRouter 