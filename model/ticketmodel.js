const mongoose=require('mongoose')

const ticketSchema=new mongoose.Schema({

   
    venue:{
        type:String,
        required:true,
    },
    organizername:{
        type:String,
        required:true

    },
    orgnizerphone:{
        type:Number,
        required:true
    },

    bookingname:{
        type:String,
        required:true,
    },
  
})

const tickets=mongoose.model("tickets",ticketSchema)
module.exports=tickets
