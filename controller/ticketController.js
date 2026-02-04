const tickets=require('../model/ticketmodel')
const bookingdetails=require('../model/bookingmodel')

exports.addTicketController=async(req,res)=>{
    console.log("add ticketcontroller");


     const{bookingname,venue,organizername,orgnizerphone}=req.body
    console.log(req.body);
    
    
    try{

        const existingBooking =await bookingdetails.findOne({bookingname})

    if(existingBooking){
        
    }
    else{
          const result = new tickets({ bookingname,venue,organizername,orgnizerphone})
            result.save()
            res.status(200).json(result)

    }

    }
    catch(err){
        res.status(406).json(err)
        

    }

    
}
