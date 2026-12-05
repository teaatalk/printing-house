import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrintService, Product } from '../models/product';
import { Category } from '../models/category';
import { Router } from '@angular/router';
import { PrinterService } from '../services/printer-service';
import { User } from '../models/user';

@Component({
  selector: 'app-printer-new-product',
  imports: [FormsModule],
  templateUrl: './printer-new-product.html',
  styleUrl: './printer-new-product.css',
})
export class PrinterNewProduct implements OnInit {
  private router = inject(Router)
  private servis = inject(PrinterService)

  product: Product = new Product()
  user: User = new User()
  categories: Category[] = [];
  subcategories: string[] = []
  newService: PrintService = new PrintService();

  unitPrice = ''
  quantity = ''
  colors = ''
  serviceAddPrice = ''
  serviceMaxHeight = ''
  serviceMaxWidth = ''
  productPicture: File | null = null
  productPicturePreview: string | null = null

  formErrors: any = {}
  serviceErrors: any = {}

  private serviceCounter = 1

  private priceRegex = /^\d+([.,]\d{1,2})?$/
  private positiveIntRegex = /^[1-9]\d*$/
  private colorsRegex = /^[a-zA-ZšđčćžŠĐČĆŽ\s]+(,[a-zA-ZšđčćžŠĐČĆŽ\s]+)*$/

  private allowedExtensions = ['jpg', 'jpeg', 'png', 'gif']
  private allowedMimes = ['image/jpeg', 'image/png', 'image/gif']

  ngOnInit(): void {
    const username = localStorage.getItem('ulogovanUsername') || ''
    this.servis.getUser(username).subscribe(user => {
      this.user = user
      if (user && user._id) {
        this.product.printHouseId = user._id
        this.loadNextProductCode()
      }
    })

    this.loadCategories()
    this.newService.serviceId = `USL-${String(this.serviceCounter).padStart(2, '0')}`
  }

  loadCategories() {
    this.servis.getCategories().subscribe(data => {
      this.categories = data
    })
  }

  loadNextProductCode() {
    if (this.user && this.user._id) {
      this.servis.getNextProductCode(this.user._id).subscribe((res: any) => {
        this.product.code = res.code   // automatski dodijeljen, korisnik ga vise NE MENJA
      })
    }
  }

  clearFormError(input_field: string) {
    if (this.formErrors[input_field]) delete this.formErrors[input_field]
  }

  clearServiceError(input_field: string) {
    if (this.serviceErrors[input_field]) delete this.serviceErrors[input_field]
  }

  onCategoryChange() {
    const selectedCat = this.categories.find(c => c.tittle === this.product.category);

    if (selectedCat) {
      this.subcategories = selectedCat.subcategory
      this.product.subcategory = '';
    } else {
      this.subcategories = [];
    }
  }

  onFileSelected(event: any) {
    this.formErrors.picture = ''
    if (this.productPicturePreview) {
      URL.revokeObjectURL(this.productPicturePreview)
      this.productPicturePreview = null
    }

    const file: File = event.target.files[0]
    if (!file) {
      this.productPicture = null
      return
    }

    const extension = file.name.split('.').pop()?.toLowerCase() || ''

    if (!this.allowedMimes.includes(file.type) || !this.allowedExtensions.includes(extension)) {
      this.formErrors.picture = 'Slika mora biti u JPG, PNG ili GIF formatu'
      event.target.value = ''
      this.productPicture = null
      return
    }

    const img = new Image()
    const imgUrl = URL.createObjectURL(file)

    img.onload = () => {
      if (img.width < 300 || img.height < 300) {
        this.formErrors.picture = 'Slika ne smije biti manja od 300x300 px'
        URL.revokeObjectURL(imgUrl)
        event.target.value = ''
        this.productPicture = null
      } else if (img.width > 1000 || img.height > 1000) {
        this.formErrors.picture = 'Slika ne smije biti veca od 1000x1000 px'
        URL.revokeObjectURL(imgUrl)
        event.target.value = ''
        this.productPicture = null
      } else {
        this.productPicture = file
        this.productPicturePreview = imgUrl
      }
    }
    img.src = imgUrl
  }

  addService() {
    this.serviceErrors = {}

    if (!this.newService.printType) {
      this.serviceErrors.printType = 'Tip štampe ne sme biti prazan'
    }

    if (!this.serviceAddPrice) {
      this.serviceErrors.price = 'Dodatna cijena ne smije biti prazna'
    } else if (!this.priceRegex.test(this.serviceAddPrice)) {
      this.serviceErrors.price = 'Unesite validnu cijenu (samo brojevi)'
    }

    if (!this.serviceMaxWidth) {
      this.serviceErrors.width = 'Max širina ne smije biti prazna'
    } else if (!this.positiveIntRegex.test(this.serviceMaxWidth)) {
      this.serviceErrors.width = 'Unesite validan broj (mm)'
    }

    if (!this.serviceMaxHeight) {
      this.serviceErrors.height = 'Max visina ne smije biti prazna'
    } else if (!this.positiveIntRegex.test(this.serviceMaxHeight)) {
      this.serviceErrors.height = 'Unesite validan broj (mm)'
    }

    if (Object.keys(this.serviceErrors).length > 0) {
      return
    }

    this.newService.additionalUnitPrice = parseFloat(this.serviceAddPrice.replace(',', '.'))
    this.newService.maxHeightMm = parseInt(this.serviceMaxHeight)
    this.newService.maxWidthMm = parseInt(this.serviceMaxWidth)

    this.product.printServices.push({ ...this.newService })

    this.formErrors.printServices = '' 

    this.serviceCounter++
    this.newService = new PrintService()
    this.newService.serviceId = `USL-${String(this.serviceCounter).padStart(2, '0')}` 
    this.serviceAddPrice = ''
    this.serviceMaxWidth = ''
    this.serviceMaxHeight = ''
  }

  removeService(index: number) {
    this.product.printServices.splice(index, 1)
  }

  addNewProduct() {
    this.formErrors = {}

    if (!this.product.name) {
      this.formErrors.name = 'Naziv proizvoda ne smije biti prazan'
    }
    if (!this.product.description) {
      this.formErrors.description = 'Opis proizvoda ne smije biti prazan'
    }

    if (!this.product.category) {
      this.formErrors.category = 'Mora se izabrati jedna kategorija'
    }
    if (!this.product.subcategory) {
      this.formErrors.subcategory = 'Mora se izabrati jedna podkategorija'
    }

    if (!this.unitPrice) {
      this.formErrors.unitPrice = "Cijena ne smije biti prazna"
    } else if (!this.priceRegex.test(this.unitPrice)) {
      this.formErrors.unitPrice = "Cijena mora pozitivan broj veci od 0"
    }

    if (!this.quantity) {
      this.formErrors.quantity = 'Kolicina ne smije biti prazna'
    } else if (!this.positiveIntRegex.test(this.quantity)) {
      this.formErrors.quantity = 'Unesite pozitivan cio broj razlicit od 0'
    }

    if (!this.productPicture) {
      this.formErrors.picture = 'Slika proizvoda je obavezna'
    }

    const colorList = this.colors.split(',').map(c => c.trim()).filter(c => c.length > 0)
    if (!this.colorsRegex.test(this.colors.trim())) {
      this.formErrors.colors = 'Boje moraju biti unesene u formatu: Boja1, Boja2, Boja3'
    }

    if (this.product.printServices.length == 0) {
      this.formErrors.printServices = 'Proizvod mora da ima bar jednu uslugu stampe'
    }

    if (Object.keys(this.formErrors).length > 0) {
      return
    }

    this.product.quantity = parseInt(this.quantity)
    this.product.unitPrice = parseFloat(this.unitPrice)
    this.product.availableColors = colorList

    const formData = new FormData()
    formData.append('code', this.product.code)
    formData.append('name', this.product.name)
    formData.append('description', this.product.description)
    formData.append('category', this.product.category)
    formData.append('subcategory', this.product.subcategory)
    formData.append('unitPrice', String(this.product.unitPrice))
    formData.append('quantity', String(this.product.quantity))
    formData.append('availableColors', JSON.stringify(this.product.availableColors))
    formData.append('printServices', JSON.stringify(this.product.printServices))
    formData.append('printHouseId', this.product.printHouseId)

    if (this.productPicture) {
      formData.append('picture', this.productPicture)
    }

    this.servis.addProduct(formData).subscribe(
      (res) => {
        alert('Proizvod je uspjesno dodat')
        this.router.navigate(['printer/products'])
      },
      (err) => {
        if (err.status === 409 && err.error?.field) {
          this.formErrors[err.error.field] = err.error.message
        } else {
          alert(err.error?.message || 'Greška pri dodavanju proizvoda')
        }
      }
    )
  }
}