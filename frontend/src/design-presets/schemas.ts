export type FoundationTokens = {
  spacing: string
  typography: string
  layout: string
  nav: string
  motion: string
  density: string
  surface: string
}

export type RecipeTokens = {
  button: string
  card: string
  list: string
}

export type HomeLayout = {
  blocks: string[]
}

export type Preset = {
  id: string
  name: string
  mode: string
  navModel: string
  tokens: FoundationTokens
  recipes: RecipeTokens
  homeLayout: HomeLayout
  cssVars: Record<string, string>
}
