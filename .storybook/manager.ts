import { addons } from 'storybook/manager-api'
import { themes } from 'storybook/theming'

import { typography } from './theme'

addons.setConfig({ theme: { ...themes.normal, ...typography } })