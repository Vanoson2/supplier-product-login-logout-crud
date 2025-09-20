import { Router } from "express";
import * as productCtrl from "../controllers/productController.js";

const router = Router();

router.get("/", productCtrl.index);
router.get("/new", productCtrl.newForm);
router.post("/", productCtrl.create);
router.get("/:id/edit", productCtrl.editForm);
router.post("/:id/update", productCtrl.update);
router.delete("/:id", productCtrl.remove);

export default router;
