import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/userRouter'
import adminRouter from './routers/adminRouter'
import printerRouter from './routers/printerRouter'
import path from 'path'
import indexRouter from './routers/indexRouter'
import clientRouter from './routers/clientRouter'

const app = express()
app.use(cors())
app.use(express.json())


mongoose.connect("mongodb://127.0.0.1:27017/probnaBaza");

const connection = mongoose.connection;
connection.once("open", () => {
    console.log("Connected to MongoDB on port 27017");
})

const router = express.Router()
router.use("/user", userRouter)
//router.use("/product", productRouter)
router.use("/admin", adminRouter)
router.use("/printer", printerRouter)
router.use("/index", indexRouter)
router.use("/client", clientRouter)

app.use("/", router);
app.use("/uploads", express.static(path.join(__dirname, '../uploads')))

//app.get('/', (req, res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log("Express running on port 4000!"))
