import express from "express";
import morgan from "morgan"; 
import helmet from "helmet";
import compression from "compression"
const app = express();
console.log(process.env.PORT)
//init midleware
app.use(express.json())
app.use(morgan("dev"))
app.use(helmet())
app.use(compression())

// init db
import "./dbs/init.database"

//init routes 
app.get("/", (req, res) => {
     res.status(200).json(); 
}) 

export default app; 