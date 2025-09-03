const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");

const userRoutes = require("./routers/users");
const postRoutes = require("./routers/posts");


require("dotenv").config();


const app = express();


const corsOptions = {
    origin: [
        'http://localhost:4000',
        'http://localhost:3000',
        'http://localhost:8000'
    ],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_STRING);
mongoose.connection.once("open", () => console.log("Now connected to MongoDB Atlas."));


app.use("/users", userRoutes);
app.use("/posts", postRoutes);


if(require.main === module) {
    app.listen(process.env.PORT || 3000, () => {
        console.log(`API is now online on port ${ process.env.PORT || 3000}`)
    })
}

module.exports = { app, mongoose };