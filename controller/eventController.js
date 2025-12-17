const eventdetails=require('../model/eventmodel')

exports.addEventController=async(req,res)=>{
    console.log("inside addeventcontroller");

    const { eventname,participantlimit,eventdate,eventlocation,  price, description}=req.body

    const eventImg =req.file.filename

    try{
        const existingUser =await eventdetails.findOne({eventdate})

        if(existingUser){

        }
        else{
            const result=new eventdetails({eventname,participantlimit,eventdate,eventlocation, price,description,eventImg})
            await result.save()
            res.status(200).json(result)
        }

    }
    catch(err){
        res.status(406).json(err)
        

    }
    
}

exports.getEventController=async(req,res)=>{
    console.log("inside get event controller");
     

    try{
        const result=await eventdetails.find()

        if(result){
            res.status(200).json(result)
        }
        else{
            res.status(404).json("No Event Found")
        }

    }
    catch(err){
        res.status(406).json(err)
    }
    
}


exports.deleteEventController=async(req,res)=>{
    console.log("inside deleteProjectController");

    const{pid}= req.params
        

try{
    const deletedEvent=await eventdetails.findByIdAndDelete({_id:pid})
    res.status(200).json(deletedEvent)

}
catch(err){
    res.status(402).json(err)

}
    
}

exports.updateEventController = async (req, res) => {
    const { id } = req.params
    console.log(id);
    // console.log(req.body);
 const {  eventname,participantlimit,eventdate,eventlocation, price,description,eventImg } = req.body

    const uploadedImg = req.file ? req.file.filename : eventImg
    try {
        const existingEvent = await eventdetails.find({ id })
   

        if (existingEvent) {
            const result = await eventdetails.findByIdAndUpdate({id:id }, { eventname,participantlimit,eventdate,eventlocation,  price, description,eventImg:uploadedImg }, { new: true })
            console.log(result);

            if (result) {
                res.status(200).json(result)
            }
            else {
                res.status(403).json("error")
            }
        }
        else {
            res.status(404).json("event not found")
        }
    }
    catch (err) {
        res.status(401).json(err)
    }
}


exports.viewHomeEventController=async(req,res)=>{
    console.log("inside view home controller");
    
    try{
        const result=(await eventdetails.find())
        if(result){
            res.status(200).json(result)
        }
        else{
            res.status(404).json("no event found")
        }

    }
    catch(err){
        res.status(406).json(err)

    }
}
