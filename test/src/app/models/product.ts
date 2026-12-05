export class Product {
  _id?: string;
  code = ''
  name = ''
  description = ''
  category = ''
  subcategory = ''
  unitPrice= 0.00
  quantity = 0
  availableColors: string[] = []
  pictureURL = ''
  additionalPictures: string[] = []
  printServices: PrintService[] = []
  printHouseId =''
  status = ''
  likesCount = 0;
  dislikesCount = 0;
  reactions: Array<{ username: string; type: 'like' | 'dislike' }> = [];
  comments: Array<{ username: string; text: string; createdAt: Date }> = [];
}

export class PrintService {
  _id?: string;
  serviceId = ''
  printType = ''
  additionalUnitPrice= 0.00
  maxWidthMm= 0
  maxHeightMm= 0
}