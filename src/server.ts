import express from "express";
import mongoose from "mongoose";
import { UserRepository } from "./repositories/UserRepository";
import { BcryptPasswordHash, JwtTokenService } from "./utils/security";
import { LoginService } from "./services/LoginService";
import { LoginController } from "./controllers/LoginController";
import { createRoutes } from "./route";
import { errorHandler } from "./errorMiddleware";

const app = express();
const PORT = process.env.PORT || 5000;

const loginService = new LoginService(
  new UserRepository(),
  new BcryptPasswordHash(),
  new JwtTokenService()
);
const loginController = new LoginController(loginService);

app.use(express.json());
app.use("/api/auth", createRoutes(loginController));
app.use(errorHandler);

async function startServer() {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/login_api");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();
