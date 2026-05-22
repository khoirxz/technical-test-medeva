import { Router } from "express";
import authRoutes from "./auth";
import healthRoutes from "./health";
import kategoriRuanganRoutes from "./kategoriRuangan";
import kelasRuanganRoutes from "./kelasRuangan";
import klinikRoutes from "./klinik";

const router = Router();

router.use(authRoutes);
router.use(healthRoutes);
router.use(kategoriRuanganRoutes);
router.use(kelasRuanganRoutes);
router.use(klinikRoutes);

export default router;
