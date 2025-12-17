const tickets=require('../model/ticketmodel')

exports.addticketController=async(req,res)=>{
    console.log("inside ticket eventcontroller");

    const {ticketid,ticketname,venue,organizername,orgnizerphone, attendeesname,attendeesphone}=req.Body

    try{
         const existingTicket =await tickets.findOne({ticketid})

        if(existingTicket){
           

        }
        else{
             
            const result=new tickets({ticketid,ticketname,venue,organizername,orgnizerphone, attendeesname,attendeesphone})
            await result.save()
            res.status(200).json(result)
    

        }

    }
    catch(err){
       res.status(406).json(err)
        

    }
    
}