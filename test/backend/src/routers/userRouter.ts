import express from "express"
import { AuthController } from "../controllers/AuthController";
import { uploadProfile } from "../middleware/upload";

const userRouter = express.Router();

userRouter
    .route('/login')
    .post((req,res)=>new AuthController().login(req,res))

userRouter
    .route('/register')
    .post(uploadProfile.single('profilepicture'),(req,res)=>new AuthController().register(req,res))
    //.post((req,res)=>new AuthController().register(req,res))

userRouter
    .route('/getUser')
    .post((req,res)=> new AuthController().getUser(req,res))


userRouter
    .route('/getUsers')
    .get((req,res)=> new AuthController().getAllUsers(req,res))



export default userRouter 