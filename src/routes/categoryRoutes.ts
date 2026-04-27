import { Router } from "express";
import * as categoryController from "../controllers/categoryController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

// Apply authMiddleware if categories should be protected
router.use(authMiddleware);

router.get("/", categoryController.getAll);
router.get("/:id", categoryController.getById);
router.post("/", categoryController.create);
router.put("/:id", categoryController.update);
router.delete("/:id", categoryController.remove);

export default router;
