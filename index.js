import express from "express";
import 'dotenv/config';
import connectDB from "./db/connectDB.js";
import {mongodbAction } from "./models/Movies.js";


const app= express();
const port= process.env.PORT;
const DATABASE_URL= process.env.DATABASE_URL 


console.log('db :', process.env.DATABASE_URL)


connectDB(DATABASE_URL);
mongodbAction();


app.listen(port,()=>console.log(`Server is running on port ${port}`))