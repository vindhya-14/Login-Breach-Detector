import express from "express";
import { checkEmailBreaches } from "../controllers/breachController.js";

const router = express.Router();

// GET /api/breaches/:email
router.get("/:email", checkEmailBreaches);

export default router;
