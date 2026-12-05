import express from "express"
import { AdminController } from "../controllers/AdminController";
import { uploadProfile } from "../middleware/upload";

const adminRouter = express.Router();

adminRouter
    .route('/getUsersByStatus')
    .get((req,res)=> new AdminController().getUsersByStatus(req,res))

adminRouter
    .route('/getUser')
    .get((req,res)=> new AdminController().getUser(req,res))

adminRouter
    .route('/updateUser')
    .put(uploadProfile.single('profilepicture'),(req,res)=> new AdminController().updateUser(req,res))

adminRouter
    .route('/deleteUser')
    .post((req,res)=>new AdminController().deleteUser(req,res))

adminRouter
    .route('/rejectUser')
    .post((req,res)=>new AdminController().rejectUser(req,res))

adminRouter
    .route('/approveUser')
    .post((req,res)=>new AdminController().approveUser(req,res))

adminRouter
    .route('/getCategories')
    .get((req,res)=> new AdminController().getCategories(req,res))

adminRouter
    .route('/addCategory')
    .post((req,res)=> new AdminController().addCategory(req,res))

adminRouter
    .route('/addSubcategory')
    .post((req,res)=> new AdminController().addSubcategory(req,res))

export default adminRouter 