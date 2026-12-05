import mongoose from 'mongoose';
const Schema = mongoose.Schema;

let OrderItem = new Schema({
    productId: { type: String, required: true },
    productName: String,
    quantity: Number,
    color: String,
    printType: String,
    unitPrice: Number,        
    additionalPrice: Number,  
    lineTotal: Number,
    printText:String,
}, { _id: false })

let Order = new Schema({
    clientUsername: { type: String, required: true },
    printerUsername: { type: String, required: true },
    printerName: String,      
    printerCity: String,      
    items: [OrderItem],
    totalAmount: Number,
    status: {
        type: String,
        enum: ['naručeno', 'u štampi', 'isporučeno', 'primljeno'],
        default: 'naruceno'
    },
    createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('OrderModel', Order, 'orders')