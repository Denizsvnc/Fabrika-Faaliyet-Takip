import { Router } from "express";
import { getData, addUretim } from "./time.controller";

const router = Router();

// /api altından geleceği için buradaki yollar ana köke göre yazılır
router.get("/data", getData);
router.post("/uretim", addUretim);

export default router;
