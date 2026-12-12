const mongoose = require('mongoose')
const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: [
            "Fiction",
            "Non-Fiction",
            "Science",
            "Technology",
            "Programming",
            "Business",
            "Biography",
            "History",
            "Fantasy",
            "Romance",
            "Mystery",
            "Thriller",
            "Horror",
            "Self-Help",
            "Education",
            "Children",
            "Comics",
            "Poetry",
            "Religion",
            "Other"
        ]
    },
    price: {
        type: Number,
        required: true,
    },
    discount: {
        type: Number,
        default: 0
    },
    publishedYear: {
        type: Number,
        required: true
    },
    isAvailable:{
        type:Boolean,
        required:true
    },
    stock:{
        type:Number,
        required:true
    },
    coverimage:{
        type:String,
        default:""
    }

},{timestamps:true}
)

const Book= mongoose.model("Book",bookSchema)
module.exports={
    Book
}