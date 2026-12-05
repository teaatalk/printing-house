import mongoose from 'mongoose';
const Schema = mongoose.Schema;

let BidItem = new Schema({
    productName: String,
    matchedProductId: String,
    unitPrice: Number,
    availableQuantity: Number
}, { _id: false })

let Bid = new Schema({
    procurementId: { type: Schema.Types.ObjectId, ref: 'ProcurementModel', required: true },
    printerUsername: { type: String, required: true },
    printerName: String,
    items: [BidItem],
    totalAmount: Number,
    submittedAt: { type: Date, default: Date.now }
})

export default mongoose.model('BidModel', Bid, 'bids')