import { Router } from "express";
import * as supplierCtrl from "../controllers/supplierController.js";

const router = Router();

router.get("/", supplierCtrl.index);
router.get("/new", supplierCtrl.newForm);
router.post("/", supplierCtrl.create);
router.get("/:id/edit", supplierCtrl.editForm);
router.post("/:id/update", supplierCtrl.update);
router.delete("/:id", supplierCtrl.remove);

export default router;
