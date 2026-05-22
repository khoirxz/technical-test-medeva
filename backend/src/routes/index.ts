import { Router } from "express";
import authRoutes from "./auth";
import healthRoutes from "./health";
import kategoriRuanganRoutes from "./kategoriRuangan";

const router = Router();

router.use(authRoutes);
router.use(healthRoutes);
router.use(kategoriRuanganRoutes);

export default router;
