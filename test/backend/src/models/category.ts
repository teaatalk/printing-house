import mongoose from 'mongoose';

const Schema = mongoose.Schema;

let Category= new Schema({
    tittle:String,
    subcategory:[String]
})

export default mongoose.model('CategoryModel', Category, 'categories')