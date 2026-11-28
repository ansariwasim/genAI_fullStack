
import app from './src/app.js'
import dotenv from "dotenv";

dotenv.config();

app.listen(process.env.PORT, ()=>{
    console.log(`Server on running port : ${process.env.PORT}`)
})