import { Router } from "express";
import { getKlinik } from "../controllers/klinikController";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

router.get("/klinik", verifyToken, getKlinik);

export default router;
