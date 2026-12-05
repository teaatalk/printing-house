export class OrderItem{
    _id?:string
    productId: string=''
    productName: string=''
    quantity=0
    color:string=''
    printType:string=''
    unitPrice:number=0
    additionalPrice:number=0
    lineTotal:number=0
    printText:string=''
}

export class Order {
  _id?: string;
  clientUsername: string = ''
  printerUsername:string = ''
  printerName:string=''
  printerCity:string=''
  items: OrderItem[]=[]
  totalAmount:number=0
  status: string = 'naručeno';
  createdAt?: Date;
}