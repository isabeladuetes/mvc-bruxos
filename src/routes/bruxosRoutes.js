import express from "express";
import { getAllBruxos, getBruxoById } from "../controllers/bruxosControllers.js";

const router = express.Router();

router.get("/", getAllBruxos);
router.get("/:id", getBruxoById);

export default router;