import express from 'express'
import dotenv, { populate } from 'dotenv'
import mongoose from 'mongoose';
import bookRoute from '../Backend/route/book.route.js'
import userRoute from '../Backend/route/user.route.js'
import cors from 'cors';

//middleware
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 4001;

//database connection
try {
    mongoose.connect(process.env.MONGODB_URI );
    console.log("Database connected successfully");
}
catch (error) {
    console.log("Database connection error", error);
}

// defining route
app.use("/book",bookRoute);
app.use("/user", userRoute);

app.listen(PORT, ()=> {
    console.log(`server is working on port ${PORT}`);
})