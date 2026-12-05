import mongoose from 'mongoose';
const Schema = mongoose.Schema;

let ProcurementItem = new Schema({
    productName: String,
    category: String,
    quantity: Number
}, { _id: false })

let Procurement = new Schema({
    clientUsername: { type: String, required: true },
    items: [ProcurementItem],
    status: {
        type: String,
        enum: ['active', 'closed'],
        default: 'active'
    },
    winnerUsername: { type: String, default: null },
    expiresAt: Date,
    createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('ProcurementModel', Procurement, 'procurements')