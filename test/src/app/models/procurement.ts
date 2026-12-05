export class ProcurementItem {
  productName = ''
  category = ''
  quantity = 0
}

export class Procurement {
  _id = ''
  clientUsername = ''
  items: ProcurementItem[] = []
  status = 'active'
  winnerUsername: string | null = null
  expiresAt: Date | null = null
  createdAt?: Date
}