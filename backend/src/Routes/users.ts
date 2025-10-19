import { Router } from "express";
import UsersController from "../Controller/UsersController.js";

const router = Router();
const controller = new UsersController();

router.post('/', controller.createUser);

export default router;