const mongoose=require('mongoose')

const eventSchema=new mongoose.Schema({

    eventname:{
        type:String,
        required:true,
    },
    // participantlimit:{
    //      type:Number,
    //      required:true,
        
    // },
    eventdate:{
        type:Date,
        required:true,
        unique:true
        
    },
    eventlocation:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
        
    },
    description:{
        type:String,
        required:true,
    },
    eventImg:{
        type:String,
        required:true,
    }

})
const eventdetails=mongoose.model("eventdetails",eventSchema)

module.exports=eventdetails
