const bookingdetails=require('../model/bookingmodel')


exports.addBookingController=async(req,res)=>{
    console.log("inside addbookingcontoller");

    const{bookingname,phoneno,email,address}=req.body
    console.log(req.body);
    
    
    try{

        const existingBooking =await bookingdetails.findOne({phoneno})

    if(existingBooking){
        
    }
    else{
          const result = new bookingdetails({ bookingname,phoneno,email,address})
            result.save()
            res.status(200).json(result)

    }

    }
    catch(err){
        res.status(406).json(err)
        

    }
}

exports.getBookingDetailController=async(req,res)=>{
    console.log("inside getbookingcontroller");
    
    try{
        
 const result=await bookingdetails.find()

        if(result){
            
            res.status(200).json(result)
        }
        else{
            res.status(404).json("No Booking Found")
        }


    }
    catch(err){
        res.status(406).json(err)
    }
    
}
