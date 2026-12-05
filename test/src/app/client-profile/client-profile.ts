import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../services/client-service';
import { User } from '../models/user';
import { Order } from '../models/order';

@Component({
  selector: 'app-client-profile',
  imports: [FormsModule],
  templateUrl: './client-profile.html',
  styleUrl: './client-profile.css',
})
export class ClientProfile implements OnInit {
  private router = inject(Router);
  private servis = inject(ClientService);

  user: User = new User();
  isLegalEntity: boolean = false;
  formErrors: any = {};
  profilePictureFile: File | null = null;
  previewPP: string | null = null;
  message = '';

  orders: Order[] = [];
  sortPrintHouseAsc = true;
  sortCityAsc = true;
  sortPriceAsc = true;

  ngOnInit(): void {
    const username = localStorage.getItem('ulogovanUsername') || '';
    
    this.servis.getUser(username).subscribe(
      user => {
        this.user = user;
        if (user.type === 'client_p') {
          this.isLegalEntity = true;
        }
      }
    );

    this.servis.getOrders(username).subscribe((orders: any) => {
      this.orders = orders;
    });
  }

  updateProfile() {
    this.formErrors = {};

    const nameRegex = /^[A-ZŠĐČĆŽ][a-zA-ZšđčćžŠĐČĆŽ]*$/;
    const phonePlusRegex = /^\+\d{6,13}$/;
    const phoneNoPlusRegex = /^\d{6,10}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@(?!.*\.([a-zA-Z]{2,})\.\1$)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;
    const instIdRegex = /^\d{8}$/;
    const taxIdRegex = /^[1-9]\d{8}$/;

    if (!this.user.firstname || this.user.firstname.trim() === '') {
      this.formErrors.firstname = 'Ime ne moze biti prazno';
    } else if (!nameRegex.test(this.user.firstname)) {
      this.formErrors.firstname = 'Ime mora poceti velikim slovom i sadrzati samo slova';
    }
    
    if (!this.user.lastname || this.user.lastname.trim() === '') {
      this.formErrors.lastname = 'Prezime ne moze biti prazno';
    } else if (!nameRegex.test(this.user.lastname)) {
      this.formErrors.lastname = 'Prezime mora poceti velikim slovom i sadrzati samo slova';
    }
    
    if (!this.user.phonenumber || this.user.phonenumber.trim() === '') {
      this.formErrors.phonenumber = 'Kontakt telefon ne moze biti prazan';
    } else if (String(this.user.phonenumber).startsWith('+')) {
      if (!phonePlusRegex.test(this.user.phonenumber)) {
        this.formErrors.phonenumber = 'Kontakt telefon sa pozivnim brojem moze sadrzati izmedju 6 i 13 cifara';
      }
    } else if (!phoneNoPlusRegex.test(this.user.phonenumber)) {
      this.formErrors.phonenumber = 'Kontakt telefon bez pozivnog broja moze sadrzati izmedju 6 i 10 cifara';
    }
    
    if (!this.user.email || this.user.email.trim() === '') {
      this.formErrors.email = 'Email adresa ne moze biti prazna';
    } else if (!emailRegex.test(this.user.email)) {
      this.formErrors.email = 'Unesite validnu email adresu';
    }

    if (this.isLegalEntity) {
      if (!this.user.institutionname || this.user.institutionname.trim() === '') {
        this.formErrors.institutionname = 'Naziv institucije ne moze biti prazan';
      }
      if (!this.user.address || this.user.address.trim() === '') {
        this.formErrors.address = 'Adresa ne moze biti prazna';
      }
      if (!this.user.institutionId || this.user.institutionId.trim() === '') {
        this.formErrors.institutionId = 'Maticni broj ne moze biti prazan';
      } else if (!instIdRegex.test(String(this.user.institutionId))) {
        this.formErrors.institutionId = 'Maticni broj mora imati tacno osam(8) cifara';
      }
      if (!this.user.taxId || this.user.taxId.trim() === '') {
        this.formErrors.taxId = 'PIB ne moze biti prazan';
      } else if (!taxIdRegex.test(String(this.user.taxId))) {
        this.formErrors.taxId = 'PIB mora imati tacno devet(9) cifara i ne smije pocinjati nulom';
      }
    }

    if (Object.keys(this.formErrors).length > 0) {
      return;
    }

    const formData = new FormData();
    formData.append('username', this.user.username);
    formData.append('firstname', this.user.firstname);
    formData.append('lastname', this.user.lastname);
    formData.append('phonenumber', this.user.phonenumber);
    formData.append('email', this.user.email);
    
    if (this.isLegalEntity) {
      formData.append('institutionname', this.user.institutionname || '');
      formData.append('address', this.user.address || '');
      formData.append('institutionId', this.user.institutionId || '');
      formData.append('taxId', this.user.taxId || '');
    }

    if (this.profilePictureFile) {
      formData.append('profilepicture', this.profilePictureFile);
    }

    this.servis.updateProfile(formData).subscribe(
      (res: any) => {
        alert("Podaci su uspjesno izmijenjeni");
        if (res.user) {
          localStorage.setItem('ulogovan', JSON.stringify(res.user));
        }
        window.location.href = '/client';
      },
      (err: any) => {
        if (err.status === 409 && err.error?.field) {
          this.formErrors[err.error.field] = err.error.message;
        } else {
          this.message = err.error?.message || 'Doslo je do greske pri slanju zahtjeva';
        }
      }
    );
  }

  setProfilePicture(event: any) {
    this.formErrors.profilepicture = '';

    if (this.previewPP) {
      URL.revokeObjectURL(this.previewPP);
      this.previewPP = null;
    }

    const ppicture: File = event.target.files[0];
    const extensions = ['jpg', 'png', 'gif', 'jpeg'];
    const mime = ['image/jpeg', 'image/png', 'image/gif'];

    if (!ppicture) {
      this.profilePictureFile = null;
      this.previewPP = null;
      return;
    }

    const picExtension = ppicture.name.split('.').pop()?.toLowerCase() || '';

    if (!mime.includes(ppicture.type) || !extensions.includes(picExtension)) {
      this.formErrors.profilepicture = "Slika mora biti u JPG, PNG ili GIF formatu";
      event.target.value = '';
      this.profilePictureFile = null;
      return;
    }

    const img = new Image();
    const imgUrl = URL.createObjectURL(ppicture);

    img.onload = () => {
      if (img.width < 100 || img.height < 100) {
        this.formErrors.profilepicture = "Profilna slika ne smije biti manja od 100x100";
        URL.revokeObjectURL(imgUrl);
        event.target.value = '';
        this.profilePictureFile = null;
      } else if (img.width > 250 || img.height > 250) {
        this.formErrors.profilepicture = "Profilna slika ne smije biti veća od 250x250";
        URL.revokeObjectURL(imgUrl);
        event.target.value = '';
        this.profilePictureFile = null;
      } else {
        this.profilePictureFile = ppicture;
        this.previewPP = imgUrl;
      }
    };
    img.src = imgUrl;
  }

  clearError(field: string) {
    if (this.formErrors[field]) {
      delete this.formErrors[field];
    }
  }

  
  sortByPrintHouse() {
  this.sortPrintHouseAsc = !this.sortPrintHouseAsc;
  this.orders.sort((a, b) => {
    const nameA = a.printerName || '';
    const nameB = b.printerName || '';
    const cmp = nameA.localeCompare(nameB);
    return this.sortPrintHouseAsc ? cmp : -cmp;
  });
}

sortByCity() {
  this.sortCityAsc = !this.sortCityAsc;
  this.orders.sort((a, b) => {
    const cityA = a.printerCity || '';
    const cityB = b.printerCity || '';
    const cmp = cityA.localeCompare(cityB);
    return this.sortCityAsc ? cmp : -cmp;
  });
}

sortByPrice() {
    this.sortPriceAsc = !this.sortPriceAsc;
    this.orders.sort((a, b) => {
      const priceA = a.totalAmount || 0;
      const priceB = b.totalAmount || 0;
      return this.sortPriceAsc ? priceA - priceB : priceB - priceA;
    });
  }
}