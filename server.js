require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const logger = require("./middleware/logger");
const bookRoutes = require("./routes/books");
const app = express();

//Middleware
app.use(express.json());
app.use(logger);

//MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.log(err);
});

//Routes
app.use("/api/books", bookRoutes);

//Invalid Route Handler
app.use((req,res)=>{
    res.status(404).json({
        message:"Route Not Found"
    });
});

//Global Error Handler
app.use((err,req,res,next)=>{
    res.status(500).json({
        message:err.message
    });
});

//Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(
        `Server Running on Port ${PORT}`
    );
});

