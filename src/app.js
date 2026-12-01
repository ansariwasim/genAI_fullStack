
import express from "express";
const app = express()
import cookieParser from "cookie-parser";


// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



// All Route Import Here
import auth from "./routes/auth.route.js"

// route with prefix
app.use("/api/v1/auth", auth)



export default app;