const adminmiddleware=(req,res,next)=>{
    if(!req.user){
        return res.status(400).send({
            message:"unauthorized user"
        })
    }
    if(req.user.role!=="admin"){
        return res.status(403).send({
            message:"Access denied allow to only Admins"
        })
    }
    next()

}
module.exports={adminmiddleware}