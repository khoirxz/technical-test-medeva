import { Router } from "express";
import { login } from "../controllers/loginController";

const router = Router();

router.post("/auth/login", login);

export default router;
