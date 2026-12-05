import mongoose from 'mongoose';

const Schema = mongoose.Schema;

let User = new Schema({
  
  username: String,
  password: String,
  firstname: String,
  lastname: String,
  phonenumber: String,
  email: String,
  profilepicture: String,
  address: String ,
  city:String,
  institutionname: String,
  institutionId: String,
  taxId: String,

  type: { 
    type: String, 
    enum: ['client_f', 'client_p', 'printer', 'admin'], 
  },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
  },
})

export default mongoose.model('UserModel', User, 'users');