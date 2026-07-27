import express from "express";
const app = express();
import cors from "cors";
import 'dotenv/config'
import mongoose from "mongoose";

app.use(cors());
app.use(express.json());
const mongoDBURL = process.env.MONGODB_URI;
const port = process.env.PORT || 8080
mongoose
    .connect(
        mongoDBURL,
    )
    .then(() => {
        console.log("Connected to db");
        app.listen(port, () => {
            console.log(`server listening on port ${port}`);
        });
    })
    .catch((error) => {
        console.log(error.message)
        console.error("database connection failed");
    });


app.get("/", async (req, res) => {
    res.send("HERE")
});