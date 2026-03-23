import './config.js'

import {app} from './app.js'
import { connectDb } from './config/db.js'

//once db is connected call the app.listen
const port = process.env.PORT
connectDb((err)=>{
    if(err){
        console.error("Failed to connect to the database. Server shutting down.");
        process.exit(1); // Stop the application if the DB connection fails
    }

    app.listen(port, () => {
        console.log(`⚙ Server is running on port ${port}`);
    });
})


app.get("/",(req,res)=>{
    return res.status(200).json({msg:"Server and Db connected working."})
})
