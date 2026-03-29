import dotenv from "dotenv";
import app from "./app.js";
import dbConnect from "./config/db.js";

dotenv.config();

const serverStart = async () => {
    try {
        await dbConnect();

        app.listen(process.env.PORT, () => {
            console.log("Server running on PORT: "+process.env.PORT);
        })

    } catch (err) {
        console.log("Error in starting server", err.message);
        process.exit(1);
    }
}

serverStart();