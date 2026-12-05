export class BidItem {
  productName = ''
  matchedProductId = ''
  unitPrice: number | null = null
  availableQuantity: number | null = null
}

export class Bid {
  _id = ''
  procurementId = ''
  printerUsername = ''
  printerName = ''
  items: BidItem[] = []
  totalAmount = 0
  submittedAt?: Date
}