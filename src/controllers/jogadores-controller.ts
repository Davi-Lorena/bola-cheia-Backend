import { JogadoresService } from "@/services/jogadores-service";
import z from "zod";
import { Request, Response } from "express"

const jogadoresService = new JogadoresService()

const divisoes = ["Série A", "Série B", "Série C", "Série D"] as const 

const jogadorSchema = z.object({
    nome: z.string().trim().min(1, {message: "Informe o nome do jogador"}).max(60, {message: "O nome deve ter no máximo 60 caracteres"}),
    time: z.string().trim().min(1, {message: "Informe o time"}).max(60, {message: "O time deve ter no máximo 60 caracteres"}),
    divisao: z.enum(divisoes, {message: "Divisão inválida"}),
    gols: z.number({message: "Informe o número de gols"}).int({message: "Os gols devem ser um número inteiro"}).min(0, {message: "Os gols não podem ser negativos"}),
    posicao: z.string().trim().max(30, {message: "A posição deve ter no máximo 30 caracteres"}).optional(),
    fotoUrl: z.union([z.url({message: "URL da foto inválida"}), z.literal("")]).optional()
})

function limparOpcionais(dados: z.infer<typeof jogadorSchema>) {
    return {
        ...dados,
        posicao: dados.posicao || undefined,
        fotoUrl: dados.fotoUrl || undefined
    }
}

class JogadoresController {

    async index(req: Request, res: Response) {

        const querySchema = z.object({
            busca: z.string().trim().optional(),
            time: z.string().trim().optional(),
            divisao: z.string().trim().optional()
        })

        const filtros = querySchema.parse(req.query)
        const jogadores = await jogadoresService.findAll(req.user!.user_id, filtros)
        res.status(200).json(jogadores)
    }

    async times(req: Request, res: Response) {

        const times = await jogadoresService.findTimes(req.user!.user_id)
        res.status(200).json(times)
    }

    async show(req: Request, res: Response) {

        const id = String(req.params.id)
        const jogador = await jogadoresService.findById(id, req.user!.user_id)
        res.status(200).json(jogador)
    }

    async create(req: Request, res: Response) {

        const dados = limparOpcionais(jogadorSchema.parse(req.body))
        const jogador = await jogadoresService.create(dados, req.user!.user_id)
        res.status(201).json(jogador)
    }

    async update(req: Request, res: Response) {

        const id = String(req.params.id)
        const dados = limparOpcionais(jogadorSchema.parse(req.body))
        const jogador = await jogadoresService.update(id, req.user!.user_id, dados)
        res.status(200).json(jogador)
    }

    async delete(req: Request, res: Response) {

        const id = String(req.params.id)
        await jogadoresService.delete(id, req.user!.user_id)
        res.status(204).send()
    }
    
}

export { JogadoresController }