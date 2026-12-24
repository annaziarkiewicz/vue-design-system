export const useStorageKeys = (gameName: string) => {
    const storageKey = `vue-${gameName.trim().toLowerCase().replace(/\s+/g, '-')}`
    const settingsKey = `${storageKey}-settings`

    return {
        settingsKey,
        storageKey
    }
}