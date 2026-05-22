import { Router } from "express";
import authRoutes from "./auth";
import healthRoutes from "./health";
import kategoriRuanganRoutes from "./kategoriRuangan";
import kelasRuanganRoutes from "./kelasRuangan";

const router = Router();

router.use(authRoutes);
router.use(healthRoutes);
router.use(kategoriRuanganRoutes);
router.use(kelasRuanganRoutes);

export default router;
