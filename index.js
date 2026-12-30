import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import userRoutes from './routes/user.js';
import todoRoutes from './routes/todo.js';
dotenv.config();
const app=express();
const port=process.env.PORT || 5000;
app.use(express.json());
app.use(express.static("public"));

app.use("/user",userRoutes);
app.use("/todo",todoRoutes);
//mongoose.connect is a asynchronous method that returns a promise and if await is not used then failed connection would also result in database connection message even when it isn't connected
try{
     await mongoose.connect(process.env.MONGO_URI);
    console.log('database connected');
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
}
catch(error){
    console.log(error.message);
}
