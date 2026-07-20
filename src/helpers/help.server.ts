import mongoose from "mongoose"
import os from "os"; 
import process from "process";
// count connect 
const countConnect = () => { 
     const numConnection = mongoose.connections.length;
     console.log(`number of connection ${numConnection}`); 
}

// check over load
const checkOverload = () => {
     const numConnection = mongoose.connections.length;
     const cores = os.cpus().length; 
     const memoryUsage = process.memoryUsage().rss; 
     const maxConnections = cores * 5;

     console.log(`Memoryusage : ${memoryUsage / 1024 / 1024}`)
     if(numConnection > maxConnections) {
          console.log(`Connection overload detect`)
     }
}