import { JogadoresController } from "@/controllers/jogadores-controller";
import { Router } from "express";

const jogadoresRoutes = Router()

const jogadoresController = new JogadoresController()

jogadoresRoutes.get("/", jogadoresController.index)
jogadoresRoutes.get("/times", jogadoresController.times)
jogadoresRoutes.get("/:id", jogadoresController.show)
jogadoresRoutes.post("/", jogadoresController.create)
jogadoresRoutes.put("/:id", jogadoresController.update)
jogadoresRoutes.delete("/:id", jogadoresController.delete)

export { jogadoresRoutes }