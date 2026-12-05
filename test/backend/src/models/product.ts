import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const CommentSchema = new mongoose.Schema({
  username: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ReactionSchema = new mongoose.Schema({
  username: { type: String, required: true },
  type: { type: String, enum: ['like', 'dislike'], required: true }
});

let PrintService= new Schema({
    serviceId:String,
    printType:String,
    additionalUnitPrice:Number,
    maxWidthMm:Number,
    maxHeightMm:Number,
})

let Product = new Schema({
    code:String,
    name:String,
    description: String,
    category:String,
    subcategory:String,
    unitPrice:Number,
    quantity:Number,
    availableColors:[String],
    pictureURL:String,
    additionalPictures:[String],
    printServices:[PrintService],
    printHouseId:{type:Schema.Types.ObjectId, ref: 'UserModel'},
    status:{
        type:String,
        enum:['aktivan','neaktivan'],
        default:'aktivan',
    },
    likesCount: { type: Number, default: 0 },
    dislikesCount: { type: Number, default: 0 },
    reactions: [ReactionSchema],
    comments: [CommentSchema]
})


export default mongoose.model('ProductModel', Product, 'products')