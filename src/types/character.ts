export type CharacterDirection = 'up' | 'down' | 'left' | 'right'
export type CharacterView = 'front' | 'back' | 'side'
export type CharacterFrames = readonly [string, ...string[]]

export type CharacterAction = {
    duration?: number
    frameDuration?: number
    loop?: boolean
} & (
    | { frames: CharacterFrames; view: CharacterView }
    | { back: CharacterFrames; front: CharacterFrames; side?: CharacterFrames }
)

export type CharacterMotion = { idle?: string } & (
    | { run?: CharacterFrames; walk: CharacterFrames }
    | { run: CharacterFrames; walk?: CharacterFrames }
)

export type PillImages = Record<CharacterView, string>

export type AnimatedImages = {
    actions?: Record<string, CharacterAction>
    back: CharacterMotion
    front: CharacterMotion
    side?: CharacterMotion
}

export type CharacterImages = PillImages | AnimatedImages

export type CharacterProps = {
    direction?: CharacterDirection
    tileSize?: 24 | 48 | 72
} & (
    | { images: PillImages; variant: 'pill' }
    | {
        action?: string
        images: AnimatedImages
        motion?: 'walk' | 'run'
        moving?: boolean
        orientation?: 'standard' | 'rotate' | 'mirror'
        paused?: boolean
        stepDuration?: number
        variant: 'animated'
        view?: 'front' | 'back'
    }
)