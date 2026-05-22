import { Router } from "express";
import {
  getKategoriRuangan,
  getKategoriRuanganById,
  createKategoriRuangan,
  updateKategoriRuangan,
} from "../controllers/kategoriRuanganController";
import { verifyToken } from "../middlewares/verifyToken";
import { checkAdmin } from "../middlewares/checkAdmin";

const router = Router();

router.get("/kategori-ruangan", verifyToken, getKategoriRuangan);
router.get("/kategori-ruangan/:id", verifyToken, getKategoriRuanganById);
router.post("/kategori-ruangan", verifyToken, checkAdmin, createKategoriRuangan);
router.put("/kategori-ruangan/:id", verifyToken, checkAdmin, updateKategoriRuangan);

export default router;
