const {Book}=require('../models/bookSchema')
const searchbookByname=async(req,res)=>{
    try{
    const {name}=req.query
    if(!name){
        return res.status(404).send({
            message:"Search not found"
        })
    }
    const searchbookByname=await Book.find({
        name:{$regex:name,$options:"i"}
    })
    if(searchbookByname.length===0){
        return res.status(404).send({
            message:`${name}  book is not found `
        })
    }
    return res.status(200).send({
        searchbookByname
    })
}
catch(error){
    return res.status(500).send({
        message:"Unable to find book , internal server error",
        error:error.message
    })
}
}

const searchbookByauthor=async(req,res)=>{
    try{
    const {author}=req.query
    if(!author){
        return res.status(404).send({
            message:"Search not found"
        })
    }
    const searchbookByauthor=await Book.find({
        author:{$regex:author,$options:"i"}
    })
    if(searchbookByauthor.length===0){
        return res.status(404).send({
            message:`${author}  books is not found `
        })
    }
    return res.status(200).send({
        searchbookByauthor
    })
}
catch(error){
    return res.status(500).send({
        message:"Unable to find book , internal server error",
        error:error.message
    })
}
}

const searchbookByprice=async(req,res)=>{
    try{
    const {price}=req.query
    if(!price){
        return res.status(404).send({
            message:"Search not found"
        })
    }
    const searchbookByprice=await Book.find({
        price:Number(price)
    })
    if(searchbookByprice.length===0){
        return res.status(404).send({
            message:`${price} price  books is not found `
        })
    }
    return res.status(200).send({
        searchbookByprice
    })
}
catch(error){
    return res.status(500).send({
        message:"Unable to find book , internal server error",
        error:error.message
    })
}
}
module.exports={
    searchbookByname,
    searchbookByauthor,
    searchbookByprice
}