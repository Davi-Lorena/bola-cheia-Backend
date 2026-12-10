// Configurações da API externa TheSportsDB (https://www.thesportsdb.com)
export const sportsDbConfig = {
    baseUrl: "https://www.thesportsdb.com/api/v1/json",
    apiKey: process.env.SPORTSDB_API_KEY ?? "123",
    // Se a API demorar mais que isso, desistimos e avisamos o usuário
    timeoutMs: 5000,
    
    cacheTtlMs: 1000 * 60 * 10,
}