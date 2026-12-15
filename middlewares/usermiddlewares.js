const jwt=require('jsonwebtoken')
const authmiddleware=async(req,res,next)=>{
    const authheaders=req.headers.authorization
    const token = authheaders.split(" ")[1]
   if(!token){
    return res.status(400).send({
        message:"Token required"
    })
   }
   try{
    const decoded=jwt.verify(
        token,
        process.env.jwtkey
    )
    req.user=decoded
   }
   catch(error){
    return res.status(500).send({
        message:"Unauthorized user",
        error:error.message
    })
   }
   next()
}
module.exports={authmiddleware}