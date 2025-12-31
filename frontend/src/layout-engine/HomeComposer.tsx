import { BlockRenderer, BlockConfig } from './BlockRenderer'

export type HomeConfig = {
  blocks: BlockConfig[]
}

export const HomeComposer = ({ config }: { config: HomeConfig }) => (
  <div className="grid gap-6">
    {config.blocks.map((block, index) => (
      <BlockRenderer key={`${block.type}-${index}`} block={block} />
    ))}
  </div>
)
