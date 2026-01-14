import express from "express";
import dotenv from "dotenv";
import Goalroutes from "./routes/goalRoutes/goalRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import { connectDb } from "./config/dbConfig.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth/authRoutes.js";
import userRoutes from "./routes/userRoutes/userRoutes.js";
import authCheck from "./middleware/authMiddleware.js";
import listRoutes from './routes/listRoutes/listRoutes.js'
import passwordRoutes from './routes/passwordRoutes/passwordRoutes.js'
import cors from "cors";

dotenv.config();
const app = express();

//MIDDLEWARES
// To use the data coming from client request,
// ex: body, form values, headers etc we need to use json() ( these are middlewares so we need to call() it )
// Without this you can't use the data from body it will show "UNDEFINED" if you use this it will convert JSON data coming from FrontEnd into JS Object
//It converts the incoming request JSON data into a "JavaScript object" and makes it accessible via req.body.
app.use(express.json()); // IT Parse/converts req data into Javascript object
app.use(cookieParser()); // To read refresh token present inside cookies & setup cookies in Browser
app.use(
  cors({
    origin: "http://localhost:5173", // react app only can access Backend data if we mention fontend Domain&Port here & It must make all fetch request to 8000 because server is listening on "port 8000"
    credentials: true, // To allow cookies / tokens / headers with request
  })
);

connectDb();
app.use(express.urlencoded({ extended: true })); // To Read form-values (fields & values) as req.body

// ROUTES
app.get("/", (req, res) => {
  res.send("Goal traker backed is running....");
});
app.use("/api/v1/goals", Goalroutes);
app.use("/api/v1/auth", authRoutes);
app.use('/api/v1/password', passwordRoutes)
app.use("/api/v1/users", authCheck, userRoutes);
app.use('/api/v1/lists',authCheck, listRoutes)

app.use(errorHandler); // Now it will overRide the "defult express error handler" & Keep custom error hanlder in last, after all routes because Express is "SYNCHRONOUS" it will catch error if any error comes in the above routes.
// Express is designed before aysnc & await so it dont know the promises. It know only "CALLBACKS" so it is "SYNCHRONOUS".

// PORT LISTENING
const port = process.env.PORT || 8080;
app.listen(port || 8080, () => {
  console.log(`server is running on port ${port}`.cyan.bgWhite);
});
