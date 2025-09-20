import { Router } from "express";
import * as productCtrl from "../controllers/productController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Public routes
router.get("/", productCtrl.index);

// Protected routes (require authentication)
router.get("/new", requireAuth, productCtrl.newForm);
router.post("/", requireAuth, productCtrl.create);
router.get("/:id/edit", requireAuth, productCtrl.editForm);
router.post("/:id/update", requireAuth, productCtrl.update);
router.delete("/:id", requireAuth, productCtrl.remove);

export default router;
