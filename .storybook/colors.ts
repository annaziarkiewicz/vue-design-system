import variables from '@/styles/_variables.scss?raw'

export const colors = Array.from(
    variables.matchAll(/^\s*(\$[\w-]+):\s*(#[\da-f]{6});/gim),
    ([, name, value]) => ({ name, value })
)

const paletteColor = (name: string) => {
    const color = colors.find(entry => entry.name === name)

    if (!color) throw new Error(`Unknown palette color: ${name}`)

    return color.value
}

export const backgrounds = {
    disable: false,
    options: {
        art: { name: 'Art', value: paletteColor('$color-milk-600') },
        light: { name: 'Light', value: '#EFEFEB' },
        dark: { name: 'Dark', value: paletteColor('$color-grey-500') }
    }
}