import express from "express";
import uploadRouter from "./routes/upload.routes.js";

const app = express();

app.use(express.json());

app.use("/file", uploadRouter)

app.get("/", (req, res) => {
    return res.status(200).json({ message: "Server ON"} );
})

export default app;