import { ExternalApiController } from "@/controllers/external-api-controller"
import { Router } from "express"

const externalRoutes = Router()

const externalApiController = new ExternalApiController()

externalRoutes.get("/times", externalApiController.searchTeams)
externalRoutes.get("/jogadores", externalApiController.searchPlayers)

export { externalRoutes }