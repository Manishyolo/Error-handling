import express from "express";
import  {authRouter}  from "./routes/auth.routes.js";
export const app = express();
import { handleError } from "./middleware/error.middleware.js";



app.use(express.json());

app.use("/user",authRouter);

app.use(handleError);

