import { Router } from "express";
import {
  getKelasRuanganList,
  getKelasRuanganById,
  createKelasRuangan,
  updateKelasRuangan,
} from "../controllers/kelasRuanganController";
import { verifyToken } from "../middlewares/verifyToken";
import { checkAdmin } from "../middlewares/checkAdmin";

const router = Router();

router.get("/kelas-ruangan", verifyToken, getKelasRuanganList);
router.get("/kelas-ruangan/:id", verifyToken, getKelasRuanganById);
router.post("/kelas-ruangan", verifyToken, checkAdmin, createKelasRuangan);
router.put("/kelas-ruangan/:id", verifyToken, checkAdmin, updateKelasRuangan);

export default router;
