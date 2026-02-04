const mongoose=require('mongoose')

const bookingSchema=new mongoose.Schema({
   
    bookingname:{
        type:String,
        required:true,
    },
    phoneno:{
        type:Number,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
   

   
  
})
const bookingdetails=mongoose.model("bookingdetails",bookingSchema)
module.exports=bookingdetails