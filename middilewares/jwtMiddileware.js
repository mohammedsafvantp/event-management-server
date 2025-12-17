const jwt=require('jsonwebtoken')

const jwtMiddileware=(req,res,next)=>{
    console.log("inside jwtmiddileware");
    console.log(`Token ${req.headers.authorization}`);

    const token=req.headers['authorization'].split(" ")[1]

    if(token){
        try{
             const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)
            console.log(jwtResponse);
            req.userId=jwtResponse.userId
            next()

        }
        catch(err){
            res.status(401).json("Authorization failed ... pleas login again !!")

        }
    }
    else{
        res.status(401).json("token is missing")
    }
    
    
}

module.exports=jwtMiddileware