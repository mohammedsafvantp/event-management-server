const mongoose=require('mongoose')

const ticketSchema=new mongoose.Schema({

    ticketid:{
        type:String,
        required:true,
        unique:true
    },
    ticketname:{
      type:String,
      required:true,
    },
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
    attendeesname:{
        type:String,
        required:true,

    },
    attendeesphone:{
        type:Number,
        required:true
    }
})

const tickets=mongoose.model("tickets",ticketSchema)
module.exports=tickets
