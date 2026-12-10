import { sportsDbConfig } from "@/configs/sportsdb"
import { AppError } from "@/utils/AppError"
import { MemoryCache } from "@/utils/MemoryCache"

const cache = new MemoryCache()

// Formato (resumido) de um time como a TheSportsDB devolve
interface SportsDbTeam {
    idTeam: string
    strTeam: string
    strLeague: string | null
    strCountry: string | null
    strBadge: string | null
    strSport: string
}

// Formato (resumido) de um jogador como a TheSportsDB devolve
interface SportsDbPlayer {
    idPlayer: string
    strPlayer: string
    strTeam: string | null
    strPosition: string | null
    strNationality: string | null
    strThumb: string | null
    strCutout: string | null
    strSport: string
    dateBorn: string | null
}

class ExternalApiService {

    // Faz a chamada HTTP para a API externa e trata os erros possíveis
    private async request<T>(path: string): Promise<T> {
        const { baseUrl, apiKey, timeoutMs, cacheTtlMs } = sportsDbConfig
        const url = `${baseUrl}/${apiKey}/${path}`

        // Se já buscamos isso há pouco tempo, devolve do cache
        const cached = cache.get<T>(path)
        if (cached) {
            return cached
        }

        let response

        try {
            response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) })
        } catch {
            // Cai aqui se a API estiver fora do ar ou demorar demais
            throw new AppError("A API externa está indisponível. Preencha os dados manualmente.", 503)
        }

        // 429 = limite de requisições do plano gratuito estourou
        if (response.status === 429) {
            throw new AppError("Limite de buscas na API externa atingido. Espere 1 minuto ou preencha manualmente.", 503)
        }

        if (!response.ok) {
            throw new AppError("Erro ao consultar a API externa. Preencha os dados manualmente.", 502)
        }

        let data: T

        try {
            data = (await response.json()) as T
        } catch {
            throw new AppError("A API externa respondeu num formato inesperado.", 502)
        }

        cache.set(path, data, cacheTtlMs)

        return data
    }

    async searchTeams(busca: string) {
        const data = await this.request<{ teams: SportsDbTeam[] | null }>(
            `searchteams.php?t=${encodeURIComponent(busca)}`
        )

        // Quando não acha nada, a API devolve "teams": null
        const teams = data.teams ?? []

        // Traduzimos para o nosso formato e ficamos só com futebol
        return teams
            .filter((team) => team.strSport === "Soccer")
            .map((team) => ({
                id: team.idTeam,
                nome: team.strTeam,
                liga: team.strLeague,
                pais: team.strCountry,
                escudoUrl: team.strBadge,
            }))
    }

    async searchPlayers(busca: string) {
        const data = await this.request<{ player: SportsDbPlayer[] | null }>(
            `searchplayers.php?p=${encodeURIComponent(busca)}`
        )

        const players = data.player ?? []

        return players
            .filter((player) => player.strSport === "Soccer")
            .map((player) => ({
                id: player.idPlayer,
                nome: player.strPlayer,
                time: player.strTeam,
                posicao: player.strPosition,
                nacionalidade: player.strNationality,
                fotoUrl: player.strCutout ?? player.strThumb,
                dataNascimento: player.dateBorn,
            }))
    }
}

export { ExternalApiService }