import express from "express"
import { IndexController } from "../controllers/IndexController";

const indexRouter = express.Router();

indexRouter
    .route('/getPrinterCounter')
    .get((req, res) => new IndexController().getPrinterCount(req, res))
 
indexRouter
    .route('/getTopProducts')
    .get((req, res) => new IndexController().getTopProducts(req, res))
 
indexRouter
    .route('/getActiveCategories')
    .get((req, res) => new IndexController().getActiveCategories(req, res))
 
indexRouter
    .route('/getSearchProudcts')
    .get((req, res) => new IndexController().searchProducts(req, res))

indexRouter
    .route('/getProductDetails')
    .get((req,res)=>new IndexController().getProductDetails(req,res))
 
export default indexRouter 