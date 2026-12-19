import express from "express";
import {config} from "dotenv";
import{connectDB, disconnectDB} from "./config/db.js";

import movieRoutes from "./routes/movieRoutes.js";

const app = express();
config();
connectDB();
//API Routes
app.use("/movies", movieRoutes)

// app.get("/hello", (req, res) => {
//     res.json({message: "Hello Word"});
// });

const PORT = 5001;
const server = app.listen(PORT, () => {
    console.log(`Server rinnung on ${PORT} port`);

}); 