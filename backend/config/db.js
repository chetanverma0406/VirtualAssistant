import mongoose from "mongoose";
const connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONDODB_URI);
        console.log("MongoDB connected");
    }   catch(error){
        console.log("MongoDB connection failed",error);       
    }
};
export default connectDb;