import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoutes";
import categoryRouter from "./routes/categoryRoutes";



const app = express();
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/categories", categoryRouter);



app.get('/', (req, res) => {
    res.json({
        status: 'Ok',
        message: 'Welcome to the backend-ke API'
    })
})

export default app;