import Express from "express";
import dotenv from "dotenv";
import cors from "cors";
import timeRoutes from "./modules/timeSplitter/time.routes";

dotenv.config();
const BACKEND_PORT = process.env.BACKEND_PORT || 5227;
const app = Express();

app.use(cors());
app.use(Express.json());

app.use("/api", timeRoutes);

app.get("/healt", (req, res) => {
    res.status(200).send("OK");
});

app.listen(BACKEND_PORT, () => {
    console.log(`Server is running on port : ${BACKEND_PORT}`);
});
