import { LoginController } from "./controllers/LoginController";
import {Router} from "express"

export function createRoutes(loginController: LoginController): Router {
  const router = Router();
  router.post("/login", loginController.login);
  return router;
}