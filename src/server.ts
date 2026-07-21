import { json } from "node:stream/consumers";
import app from "./app.js"; 
import dotenv, { config } from "dotenv";
dotenv.config()


const port = process.env.PORT || 8686;

app.listen(port, () => { 
     console.log("Server on running..."); 
     
}); 