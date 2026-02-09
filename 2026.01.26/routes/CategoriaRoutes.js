import express from 'express';
import CategoriaController from '../controllers/CategoriaControllers.js'

const router = express.Router();


router.get("/", CategoriaController.index)
router.post("/", CategoriaController.store)
router.put("/:id", CategoriaController.update)
router.delete("/:id", CategoriaController.destroy)


export default router;