import multer from "multer";
import path from "node:path";
import fs from 'fs'

const profileStorage = multer.diskStorage({
    destination: (req, file, cb)=>{
        const dir = 'uploads/profile_pictures';
        if(!fs.existsSync(dir)){
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir )
    },
    filename:  (req, file, cb)=>{
        const name =  Date.now() + '-' + Math.round(Math.random()*1e9)
        cb(null, name +path.extname(file.originalname))
    }
})

const productStorage = multer.diskStorage({
    destination: (req, file, cb) => {
    const dir = 'uploads/product_pictures';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir )
    },
    filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
})

const fileFilter= (req: any, file: Express.Multer.File, cb:multer.FileFilterCallback)=>{
    const mimesOk = ['image/jpeg', 'image/png', 'image/gif']
    const extensOk = /\.(jpe?g|png|gif)$/i
    if(mimesOk.includes(file.mimetype) && extensOk.test(path.extname(file.originalname))){
        cb(null, true)
    } else {
        cb( new Error ('Nedozvoljen format slike'))
    }
}

//export const upload = multer({storage, fileFilter});
export const uploadProfile = multer({ storage: profileStorage, fileFilter });
export const uploadProduct = multer({ storage: productStorage, fileFilter });