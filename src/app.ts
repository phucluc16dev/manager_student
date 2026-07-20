import express from "express";
import morgan from "morgan"; 

const app = express();

//init midleware
app.use(express.json()); 
app.use(morgan("dev")); 
// init db
import "./dbs/init.database"

//init routes 

app.get("/", (req, res) => {
     res.status(200).json(); 
}) 

export default app; 