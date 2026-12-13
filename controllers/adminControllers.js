const {Admin}=require('../models/adminschema')
const{User}=require('../models/userSchema')
const {Book}=require('../models/bookSchema')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

const adminregister=async(req,res)=>{
    try{
    const {name,email,password,phone,}=req.body
    const exstingadmin= await Admin.findOne({email})
    if(exstingadmin){
        return res.status(400).send({
            message:"This email already registered as admin"
        })
    }
    const hashedpassword=await bcrypt.hash(password,10)
    await Admin.create({
        name:name,
        email:email,
        password:hashedpassword,
        phone:phone
    })
    return res.status(200).send({
        message:"Admin created succesfully"
    })}
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }
}

const adminlogin=async(req,res)=>{
    try{
        const {email,password}=req.body
        const adminlog= await Admin.findOne({email})
        if(!adminlog){
            return res.status(404).send({
                message:"This email not registered"
            })
        }
        const ismatch=await bcrypt.compare(
            password,
            adminlog.password
        )
        if(!ismatch){
            return res.status(200).send({
                message:"Password incorrect"
            })
        }
        const token = jwt.sign({
            _id:adminlog._id,
            name:adminlog.name,
            role:adminlog.role
    },
        
            process.env.jwtkey,
            { expiresIn: '1d' }
)
        return res.status(200).send({
            message:"Login succesfully",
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



const AdminUpdateprofile =  async (req, res) => {
    try {
        const { name, phone, address } = req.body
        const UserprofileUpdate = await User.findByIdAndUpdate(req.params.id, {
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
                message: "User Profile not found"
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

const AdminDeleteUserProfile=async(req,res)=>{
    try{
    const useraccountdelete = await User.findByIdAndDelete(req.params.id)
    if(!useraccountdelete){
        return res.status(404).send({
            message:"User account not found to delete"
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

const adminCreateBook=async(req,res)=>{
    try{
        const{name,author,description,category,price,publishedYear,isAvailable,stock}=req.body
        const existingbook=await Book.findOne({name})
        if(existingbook){
            return res.status(409).send({
                message:"This book already existing"
            })
        }
          const coverimage = req.file
            ? `/uploads/${req.file.filename}`
            : "";
        await Book.create({
            name:name,
            author:author,
            description:description,
            category:category,
            price:price,
            publishedYear:publishedYear,
            isAvailable:isAvailable,
            stock:stock,
            coverimage:coverimage
        })
        return res.status(200).send({
            message:"Book created successfully"
        })
    }
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }
}
const Admingetallbooks=async(req,res)=>{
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

const Adminupdatebook=async(req,res)=>{
    try{
    const{name,author,description,category,price,discount,publishedYear,isAvailable,stock,coverimage}=req.body
     if (req.file) {
            updateData.coverimage = `/uploads/${req.file.filename}`;
        }
    const UpdateBook=await Book.findByIdAndUpdate(req.params.id,{
        name:name,
        author:author,
        description:description,
        category:category,
        price:price,
        discount:discount,
        publishedYear:publishedYear,
        isAvailable:isAvailable,
        stock:stock,
        coverimage:coverimage
    },
        {
            new :true,
            runValidators:true
        })
        if(!UpdateBook){
            return res.status(404).send({
                message:"Book not found to update"
            })
        }
        return res.status(200).send({
            message:"Book updated",
            UpdateBook
        })

    }
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }


}

const Admindeletebook=async(req,res)=>{
    try{
    
    const deleteBook=await Book.findByIdAndDelete(req.params.id)
  
        if (!deleteBook) {
            return res.status(404).send({
                message: "Book not found to delete"
            });
        }

        return res.status(200).send({
            message: "Book deleted successfully",
           
        });
    
    }
    catch(error){
        return res.status(500).send({
            message:"Internal server error",
            error:error.message
        })
    }


}

const Adminlogout=async(req,res)=>{
   try{
    return res.status(200).send({
        message:"Admin logout"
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
    adminregister,
    adminlogin,
    AdminUpdateprofile,
    AdminDeleteUserProfile,
    adminCreateBook,
    Admingetallbooks,
    Adminupdatebook,
    Admindeletebook,
    Adminlogout
}

