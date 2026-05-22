import { Router } from "express";
import authRoutes from "./auth";
import healthRoutes from "./health";

const router = Router();

router.use(authRoutes);
router.use(healthRoutes);

export default router;
