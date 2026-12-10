interface CacheItem {
    value: unknown
    expiresAt: number
}

class MemoryCache {
    private items = new Map<string, CacheItem>()

    get<T>(key: string): T | undefined {
        const item = this.items.get(key)

        if (!item) return undefined


        if (Date.now() > item.expiresAt) {
            this.items.delete(key)
            return undefined
        }

        return item.value as T
    }

    set(key: string, value: unknown, ttlMs: number) {
        this.items.set(key, { value, expiresAt: Date.now() + ttlMs })
    }
}

export { MemoryCache }