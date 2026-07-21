
import mongosee, { model } from "mongoose";

const connectString = `mongodb://${process.env.DEV_DB_HOST}:${process.env.DEV_DB_PORT}/${process.env.DEV_DB_NAME}`; 

class Database {
     static instance: Database; 

     constructor() {
          this.connect(); 
     }
     connect() {
          try {
               mongosee.connect(connectString).then(() => {
                    console.log("Connected"); 
               });
          } catch (error) {
               console.log("error"); 
          }
     }
     // ap dung desing patern : singleton (toi uu luong connection)
     static getInstance() {
          if(!Database.instance) {
               Database.instance = new Database(); 
          } 
          return Database.instance;
     }
}

const instanceMongodb = Database.getInstance;
export default instanceMongodb; 

