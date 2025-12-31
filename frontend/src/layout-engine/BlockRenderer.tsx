import { blocks } from './blocks/registry'

export type BlockConfig = {
  type: string
  title?: string
  items?: string[]
}

export const BlockRenderer = ({ block }: { block: BlockConfig }) => {
  const Block = blocks[block.type]
  if (!Block) return null
  return <>{Block({ title: block.title, items: block.items })}</>
}
