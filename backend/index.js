import express from "express";
import cors from "cors";
import todoRouter from "./routes/todoRouter.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Server is live!"));

app.use("/api/todo", todoRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));
