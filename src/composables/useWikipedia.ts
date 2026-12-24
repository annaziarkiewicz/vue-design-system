type WikipediaAvatarMode = 'exact' | 'search'

interface WikipediaPageApi {
    thumbnail?: {
        source: string
    }
}

interface WikipediaSearchApi {
    query?: {
        pages?: Record<string, WikipediaPageApi>
    }
}

const wikipediaLanguages = ['pl', 'en']

export const useWikipedia = () => {
    const getWikipediaAvatar = async (
        language: string,
        name: string,
        mode: WikipediaAvatarMode,
        signal: AbortSignal
    ) => {
        const searchParams = mode === 'exact'
            ? `titles=${encodeURIComponent(name)}&redirects=1`
            : `generator=search&gsrsearch=${encodeURIComponent(`"${name}"`)}&gsrwhat=title&gsrlimit=1`

        const response = await fetch(
            `https://${language}.wikipedia.org/w/api.php?action=query&${searchParams}&prop=pageimages&piprop=thumbnail&pithumbsize=96&format=json&origin=*`,
            { signal }
        )

        if (!response.ok) return null

        const wikipediaData: WikipediaSearchApi = await response.json()
        const pages = Object.values(wikipediaData.query?.pages ?? {})

        return pages[0]?.thumbnail?.source ?? null
    }

    const getAvatar = async (
        name: string,
        signal: AbortSignal
    ): Promise<string | null> => {
        signal.throwIfAborted()

        if (!name.trim()) return null

        const modes: WikipediaAvatarMode[] = ['exact', 'search']

        for (const mode of modes) {
            for (const language of wikipediaLanguages) {
                try {
                    const avatar = await getWikipediaAvatar(
                        language,
                        name,
                        mode,
                        signal
                    )

                    if (avatar) {
                        return avatar
                    }
                } catch (caughtError) {
                    signal.throwIfAborted()

                    if (caughtError instanceof Error && caughtError.name === 'AbortError') {
                        throw caughtError
                    }
                }
            }
        }

        return null
    }

    return { getAvatar }
}