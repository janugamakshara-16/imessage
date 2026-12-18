import express from "express"
import { checkAuth } from "../controllers/auth.controller.js";


const router = express.Router();

// /api/auth/check
router.get("/check",checkAuth);
export default router