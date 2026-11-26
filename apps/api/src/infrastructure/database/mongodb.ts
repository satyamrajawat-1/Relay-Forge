import mongoose from "mongoose";
import {env} from "../../config/env.js";


async function connectToDatabase(): Promise<void> {
       const connect = await mongoose.connect(env.MONGODB_URI);
       console.log("Connected to MongoDB", connect.connection.host, connect.connection.name);
    
}

async function disconnectFromDatabase(): Promise<void> {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
}

export{
    connectToDatabase,
    disconnectFromDatabase
}
