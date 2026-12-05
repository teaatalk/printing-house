import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  private router= inject(Router)
  private servis = inject(AuthService)

  username=""
  password=""
  type="client_f"
  message=""
  firstname=''
  lastname=''
  phonenumber=''
  email=''
  profilepicture=''
  instname=''
  instId=''
  taxId=''
  address=''
  city=''
  passError=''
  formErrors:any = {}
  profilePictureFile:File | null=null

  register(){

    this.formErrors={}

    const nameRegex = /^[A-ZŠĐČĆŽ][a-zA-ZšđčćžŠĐČĆŽ]*$/
    const phonePlusRegex = /^\+\d{6,13}$/
    const phoneNoPlusRegex =/^\d{6,10}$/
    const emailRegex1=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i
    const emailRegex=/^[a-zA-Z0-9._%+-]+@(?!.*\.([a-zA-Z]{2,})\.\1$)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;
    const instIdRegex= /^\d{8}$/
    const taxIdRegex= /^[1-9]\d{8}$/


    if(!this.username || this.username.trim() === ''){
      this.formErrors.username='Korisnicko ime ne moze biti prazno'
    }
    if(!this.password || this.password.trim() === ''){
      this.formErrors.password='Lozinka ne moze biti prazna'
    }
    
    if(!this.firstname || this.firstname.trim() === ''){
      this.formErrors.firstname='Ime ne moze biti prazno'
    }else if(!nameRegex.test(this.firstname)){
      this.formErrors.firstname='Ime mora poceti velikim slovom i sadrzati samo slova'
    }
    if(!this.lastname || this.lastname.trim() === ''){
      this.formErrors.lastname='Prezime ne moze biti prazno'
    }
    else if(!nameRegex.test(this.lastname)){
      this.formErrors.lastname='Prezime mora poceti velikim slovom i sadrzati samo slova'
    }
    if(!this.phonenumber || this.phonenumber.trim() === ''){
      this.formErrors.phonenumber='Kontakt telefon ne moze biti prazan'
    }
    else if(this.phonenumber.startsWith('+')){
      if(!phonePlusRegex.test(this.phonenumber)){
        this.formErrors.phonenumber='Kontakt telefon sa pozivnim brojem moze sadrzati izmedju 6 i 13 cifara'
      }
    }
    else if(!phoneNoPlusRegex.test(this.phonenumber)){
      this.formErrors.phonenumber='Kontakt telefon bez pozivnog broja moze sadrzati izmedju 6 i 10 cifara'
    }
    if(!this.email || this.email.trim() === ''){
      this.formErrors.email='Email adresa ne moze biti prazna'
    }
    else if(!emailRegex.test(this.email)){
      this.formErrors.email='Unesite validnu email adresu'
    }

    if(this.type=='client_p' || this.type==='printer'){
      if(!this.instname || this.instname.trim() === ''){
        this.formErrors.instname='Naziv institucije ne moze biti prazan'
      }
      if(!this.address || this.address.trim() === ''){
        this.formErrors.address='Adresa ne moze biti prazna'
      }
      if(!this.city || this.city.trim() === ''){
        this.formErrors.city='Grad ne moze biti prazan'
      }
      if(!this.instId || this.instId.trim() === ''){
        this.formErrors.instId='Maticni broj ne moze biti prazan'
      }
      else if(!instIdRegex.test(this.instId)){
        this.formErrors.instId='Maticni broj mora imati tacno osam(8) cifara'
      }
      if(!this.taxId || this.taxId.trim() === ''){
        this.formErrors.taxId='PIB ne moze biti prazan'
      } 
      else if(!taxIdRegex.test(this.taxId)){
        this.formErrors.taxId='PIB mora imati tacno devet(9) cifara i ne smije pocinjati nulom'
      }     

    }

    if(Object.keys(this.formErrors).length>0 || this.passError!==''){
      return
    }

    const registerData: Record<string, any> = {
        username: this.username,
        password: this.password,
        firstname: this.firstname,
        lastname: this.lastname,
        phonenumber:  this.phonenumber,
        email: this.email,
        address:this.address,
        city:this.city,
        type: this.type,
        status: 'pending'
    }

    if(this.type=='client_p' || this.type=='printer'){
      registerData['address'] = this.address,
      registerData['institutionname'] = this.instname,
      registerData['institutionId'] = this.instId,
      registerData['taxId'] = this.taxId
      
    }

    this.servis.register(registerData, this.profilePictureFile).subscribe((res) =>{
        alert("Zahtjev za registraciju je poslat i ceka odobrenje")
        this.router.navigate([''])
      },
      (err) => {
        if(err.status==409 && err.error?.field){
          this.formErrors[err.error.field]= err.error.message
        }
          else {this.message = err.error?.message || 'Doslo je do greske pri slanju zahtjeva'
        }
      }
    )

  }

  passChange(){

    delete this.formErrors.password;
    
    if (!this.password || this.password ==='') {
      this.passError='' 
      return
    }
    const passErrors = this.passwordValidation(this.password)
    
    if(passErrors.length>0){
      this.passError ='Lozinka mora da '+ passErrors.join(' ,')+'.'
    }else{
      this.passError=''
    }
  }

  passwordValidation(password:string):String[]{
    const errors: String[]=[]

    if(password.length<8 || password.length>12){
      errors.push('ima između 8 i 12 karaktera')
    }
    if(!/^[a-zA-Z]/.test(password)){
      errors.push('pocinje slovom')
    }
    if(!/[A-Z]/.test(password)){
      errors.push('sadrži bar jedno veliko slovo')
    }
    if(!/\d/.test(password)){
      errors.push('sadrži bar jedan broj')
    }
    if(!/[^a-zA-Z0-9]/.test(password)){
      errors.push('sadrži bar jedan specijalni karakter')
    }
    return errors;
  }

  setProfilePicture(event:any){
    this.formErrors.profilepicture=''
    const ppicture: File = event.target.files[0]
    const extensions = ['jpg','png','gif','jpeg']
    const mime = ['image/jpeg','image/png','image/gif']

    if(!ppicture){
      //this.profilepicture='default_profile_image.jpg'
      this.profilePictureFile=null
      return
    }

    const picExtension = ppicture.name.split('.').pop()?.toLowerCase() || '' 

    if(!mime.includes(ppicture.type) || !extensions.includes(picExtension) ){
      this.formErrors.profilepicture="Slika mora biti u JPG, PNG ili GIF formatu"
      event.target.value = ''
      this.profilePictureFile = null;
      return;
    }

    const img= new Image()
    const imgUrl = URL.createObjectURL(ppicture)

    img.onload = ()=>{
      URL.revokeObjectURL(imgUrl)
      if( img.width<100 || img.height <100){
        this.formErrors.profilepicture="Profilna slika ne smije biti manja od 100x100"
        event.target.value=''
        this.profilePictureFile = null;
      }  else if( img.width >250 || img.height>250){
        this.formErrors.profilepicture="Profilna slika ne smije biti veca od 250x250"
        event.target.value=''
        this.profilePictureFile = null;
      }
      else {
        this.profilePictureFile = ppicture
        this.profilepicture= ppicture.name
      }
    }
    img.src= imgUrl;
  }

  clearError(field:string){
    if(this.formErrors[field]){
      delete this.formErrors[field];
    }
  }
}


