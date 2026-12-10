import { ExternalApiService } from "@/services/external-api-service"
import { Request, Response } from "express"
import { z } from "zod"

const externalApiService = new ExternalApiService()

// A busca vem na URL, ex.: /externo/times?busca=Flamengo
const querySchema = z.object({
    busca: z.string().trim().min(2, { message: "Digite pelo menos 2 letras para buscar" }),
})

class ExternalApiController {

    async searchTeams(req: Request, res: Response) {
        const { busca } = querySchema.parse(req.query)

        const times = await externalApiService.searchTeams(busca)

        res.status(200).json(times)
    }

    async searchPlayers(req: Request, res: Response) {
        const { busca } = querySchema.parse(req.query)

        const jogadores = await externalApiService.searchPlayers(busca)

        res.status(200).json(jogadores)
    }
}

export { ExternalApiController }