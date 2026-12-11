const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')


const jwt = require('jsonwebtoken')
dotenv.config()
const cors = require('cors')
const { Admin } = require('./models/adminschema')
const app = express()
const path = require('path');

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.mongodburl)
    .then(() => {
        console.log("mongodb connected succesfully")
    })
    .catch((error) => {
        console.log(error)
    })

const adminroutes = require('./routes/adminRoutes')
const userroutes = require('./routes/userRoutes')
const { User } = require('./models/userSchema')
const { Book } = require('./models/bookSchema')




app.use('/', adminroutes)
app.use('/', userroutes)




app.listen(process.env.port, () => {
    console.log("server running successfully")
})