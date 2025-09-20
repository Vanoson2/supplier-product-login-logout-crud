import { Router } from "express";
import * as supplierCtrl from "../controllers/supplierController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Public routes
router.get("/", supplierCtrl.index);

// Protected routes (require authentication)
router.get("/new", requireAuth, supplierCtrl.newForm);
router.post("/", requireAuth, supplierCtrl.create);
router.delete("/:id", requireAuth, supplierCtrl.remove);
router.get("/:id/edit", requireAuth, supplierCtrl.editForm);
router.post("/:id/update", requireAuth, supplierCtrl.update);

export default router;
