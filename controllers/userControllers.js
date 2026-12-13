const {User}=require('../models/userSchema')
const {Book}=require('../models/bookSchema')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

const userregister=async(req,res)=>{
    try{
    const {name,email,password,phone,address,}=req.body
    const exstinguser= await User.findOne({email})
    if(exstinguser){
        return res.status(400).send({
            message:"This email already registered"
        })
    }
    const hashedpassword=await bcrypt.hash(password,10)
    await User.create({
        name:name,
        email:email,
        password:hashedpassword,
        phone:phone,
        address:address

    })
    return res.status(200).send({
        message:"Your account created successfully"
    })}
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }
}

const userlogin=async(req,res)=>{
    try{
        const {email,password}=req.body
        const userlog= await User.findOne({email})
        if(!userlog){
            return res.status(404).send({
                message:"This email not registered"
            })
        }
        const ismatch=await bcrypt.compare(
            password,
            userlog.password
        )
        if(!ismatch){
            return res.status(200).send({
                message:"Password incorrect"
            })
        }
        if(!userlog.isActive){
            return res.status(403).send({
                message:"Your account is Inactive"
            })
        }
        const token = jwt.sign({
            _id:userlog._id,
            name:userlog.name,
            role:userlog.role
    },
        
            process.env.jwtkey,
            { expiresIn: '1d' }
)
        return res.status(200).send({
            message:`${userlog.name} Login succesfully`,
            token
        })
    }
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }
}

const userprofile=async(req,res)=>{
    try{
    const userProfile = await User.findById(req.user._id)
    if(!userProfile){
        return res.status(404).send({
            message:"Your profile is not found"
        })
    }
    return res.status(200).send({
        message:"Your Profile Fetched succesfully",
        userProfile
    })
    }
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }

}


const userUpdateprofile =  async (req, res) => {
    try {
        const { name, phone, address } = req.body
        const UserprofileUpdate = await User.findByIdAndUpdate(req.user._id, {
            name: name,
            phone: phone,
            address: address
        },
            {
                new: true,
                runValidators:true
    })
        if (!UserprofileUpdate) {
            return res.status(404).send({
                message: "Profile not found"
            })
        }
        return res.status(200).send({
            message: "Profile updated successfully",
            UserprofileUpdate
        })
    }
    catch (error) {
        return res.status(500).send({
            message: "Internal server error",
            error: error.message

        })
    }
}

const userdeleteprofile=async(req,res)=>{
    try{
    const useraccountdelete = await User.findByIdAndDelete(req.user._id)
    if(!useraccountdelete){
        return res.status(404).send({
            message:"Your account not found to delete"
        })
    }
    return res.status(200).send({
        message:"Account deleted"
    })
}
catch(error){
    return res.status(500).send({
        message:"Internal server error",
        error:error.message
    })
}
}
const usergetallbooks=async(req,res)=>{
    try{
    const userGetallbooks=await Book.find()
    if(!userGetallbooks){
        return res.status(404).send({
            message:"Books not found"
        })
    }
    return res.status(200).send({
        userGetallbooks
    })
}
catch(error){
    return res.status(500).send({
        message:"Internal server error",
        error:error.message
    })
}
}

const Userlogout=async(req,res)=>{
   try{
    return res.status(200).send({
        message:`${req.user.name} logout ` 
    })
   }
   catch(error){
    return res.status(500).send({
        message:"Internal server error",
        error:error.message
    })
   }
}
module.exports={
    userregister,
    userlogin,
    userprofile,
    userUpdateprofile,
    userdeleteprofile,
    usergetallbooks,
    Userlogout
}

