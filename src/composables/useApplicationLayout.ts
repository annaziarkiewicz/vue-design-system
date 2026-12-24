import { computed, inject, provide, type InjectionKey, type Ref } from 'vue'

export const applicationMaxWidths = {
    portrait: 400,
    square: 648,
    landscape: 960
} as const

export type ApplicationLayout = keyof typeof applicationMaxWidths

const applicationLayoutKey: InjectionKey<Readonly<Ref<ApplicationLayout>>> = Symbol('applicationLayout')
const defaultApplicationLayout = computed<ApplicationLayout>(() => 'square')

export const provideApplicationLayout = (layout: Readonly<Ref<ApplicationLayout>>) => {
    provide(applicationLayoutKey, layout)
}

export const useApplicationLayout = () => {
    const layout = inject(applicationLayoutKey, defaultApplicationLayout)
    const maxWidth = computed(() => applicationMaxWidths[layout.value])

    return { layout, maxWidth }
}