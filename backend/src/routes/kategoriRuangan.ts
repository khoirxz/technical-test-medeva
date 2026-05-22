import { Router } from "express";
import { getKategoriRuangan } from "../controllers/kategoriRuanganController";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

router.get("/kategori-ruangan", verifyToken, getKategoriRuangan);

export default router;
