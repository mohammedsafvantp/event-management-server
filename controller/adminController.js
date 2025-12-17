const admins=require("../model/adminmodel")
const jwt=require('jsonwebtoken')

exports.registerController= async(req,res)=>{
    
    
    const {name,email,password,role}=req.body
    
    try{
        const existingUser = await admins.findOne({email})
        if(existingUser){
            res.status(406).json("user already exist")
        }
        else{
            
            const newUser = new admins({name,email,password,role:'user'})
            await newUser.save()
            res.status(200).json(newUser)
        }

    }
    catch(err){
        res.status(401).json(err)
    }

    
    
}

exports.loginController= async(req,res)=>{
    

    const {email,password}=req.body
    console.log(email,password);
    

    try{
        const existingUser=await admins.findOne({email,password})
        if(existingUser){
           
            const token=jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)
            res.status(200).json({user:existingUser,token})
        }
        else{
            res.status(404).json("invalid email/password")
        }
    }
    catch(err){
        res.status(401).json(err)

    }
    
}

exports.getRegisterController=async(req,res)=>{
    console.log("inside get event controller");
     

    try{
        const result=await admins.find({role:'user'})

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

