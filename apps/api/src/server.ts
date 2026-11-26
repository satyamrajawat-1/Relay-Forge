import {env} from "./config/env.js";
import {app} from "./app.js";
import {connectToDatabase} from "./infrastructure/database/mongodb.js";


const PORT = env.PORT;

async function startServer() {
    try {
        await connectToDatabase();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting the server:", error);
        process.exit(1);
    }
}

startServer();
