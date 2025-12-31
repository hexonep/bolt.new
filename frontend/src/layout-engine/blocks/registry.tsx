import { ReactNode } from 'react'
import { Card, Section, Title } from '../../ui'

export type BlockProps = {
  title?: string
  items?: string[]
}

const list = (items: string[]) => (
  <div className="grid gap-3 md:grid-cols-3">
    {items.map((item) => (
      <Card key={item} className="p-4">
        <Title size="sm">{item}</Title>
      </Card>
    ))}
  </div>
)

export const blocks: Record<string, (props: BlockProps) => ReactNode> = {
  hero: ({ title }) => (
    <Section className="grid gap-4 md:grid-cols-[2fr_1fr]">
      <div>
        <Title size="lg">{title || 'Hero headline'}</Title>
        <p className="text-sm text-muted-foreground">Primary positioning statement with high contrast layout.</p>
      </div>
      <Card className="h-40" />
    </Section>
  ),
  valueGrid: ({ items = ['Value One', 'Value Two', 'Value Three'] }) => list(items),
  featured: ({ title }) => (
    <Section>
      <Title size="md">{title || 'Featured'}</Title>
      <Card className="h-48" />
    </Section>
  ),
  testimonial: ({ title }) => (
    <Section>
      <Title size="sm">{title || 'Testimonials'}</Title>
      <div className="grid gap-3 md:grid-cols-2">
        <Card className="p-4">"Loved by teams."</Card>
        <Card className="p-4">"High conversion layout."</Card>
      </div>
    </Section>
  ),
  cta: ({ title }) => (
    <Section className="flex items-center justify-between gap-4">
      <Title size="md">{title || 'Ready to start?'}</Title>
      <button className="rounded-lg bg-accent px-4 py-2 text-white">Get started</button>
    </Section>
  ),
  gallery: () => (
    <Section>
      <div className="grid gap-3 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={i} className="h-32" />
        ))}
      </div>
    </Section>
  ),
  stats: () => (
    <Section className="grid gap-4 md:grid-cols-4">
      {['+42%', '1.2k', '98%', '24/7'].map((stat) => (
        <Card key={stat} className="p-4 text-xl font-semibold">
          {stat}
        </Card>
      ))}
    </Section>
  ),
  faq: () => (
    <Section>
      <Title size="sm">FAQ</Title>
      <div className="grid gap-2">
        {['Setup time', 'Billing', 'Support'].map((q) => (
          <Card key={q} className="p-3">{q}</Card>
        ))}
      </div>
    </Section>
  ),
  steps: () => list(['Step One', 'Step Two', 'Step Three']),
  brandStrip: () => (
    <Section className="flex flex-wrap gap-3">
      {['Nova', 'Axis', 'Orbit', 'Pulse'].map((brand) => (
        <Card key={brand} className="px-4 py-2 text-sm">
          {brand}
        </Card>
      ))}
    </Section>
  ),
  newsletter: () => (
    <Section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <Title size="sm">Weekly updates</Title>
      <input className="rounded-lg border border-muted bg-white px-3 py-2" placeholder="Email" />
    </Section>
  ),
  footer: () => (
    <Section className="text-xs text-muted-foreground">Footer navigation and legal.</Section>
  ),
  heroSplit: ({ title }) => (
    <Section className="grid gap-6 md:grid-cols-2">
      <Title size="lg">{title || 'Split hero'}</Title>
      <Card className="h-48" />
    </Section>
  ),
  story: () => (
    <Section>
      <Title size="sm">Story</Title>
      <p className="text-sm text-muted-foreground">Narrative layout with editorial rhythm.</p>
    </Section>
  ),
  serviceTiles: () => list(['Service A', 'Service B', 'Service C']),
  caseStudies: () => list(['Case One', 'Case Two', 'Case Three']),
  metrics: () => list(['Metric A', 'Metric B', 'Metric C']),
  timeline: () => list(['Phase 1', 'Phase 2', 'Phase 3']),
  team: () => list(['Leader', 'Designer', 'Engineer']),
  press: () => list(['Press A', 'Press B', 'Press C']),
  map: () => <Card className="h-56" />,
  heroVideo: ({ title }) => (
    <Section>
      <Title size="lg">{title || 'Hero video'}</Title>
      <Card className="h-56" />
    </Section>
  ),
  highlights: () => list(['Highlight One', 'Highlight Two', 'Highlight Three']),
  productGrid: () => list(['Product A', 'Product B', 'Product C']),
  collections: () => list(['Collection A', 'Collection B', 'Collection C']),
  promo: () => <Card className="h-40" />,
  pricing: () => list(['Starter', 'Growth', 'Enterprise']),
  ugc: () => list(['Photo A', 'Photo B', 'Photo C']),
  heroCentered: ({ title }) => (
    <Section className="text-center">
      <Title size="lg">{title || 'Centered hero'}</Title>
      <p className="text-sm text-muted-foreground">Short supporting line.</p>
    </Section>
  ),
  offers: () => list(['Offer A', 'Offer B', 'Offer C']),
  menu: () => list(['Menu A', 'Menu B', 'Menu C']),
  chef: () => list(['Chef Profile', 'Signature Dish', 'Awards']),
  reservation: () => <Card className="h-36" />,
  ambience: () => list(['Interior', 'Patio', 'Private']),
  reviews: () => list(['Review A', 'Review B', 'Review C']),
  events: () => list(['Event A', 'Event B', 'Event C']),
  heroStack: ({ title }) => (
    <Section>
      <Title size="lg">{title || 'Stacked hero'}</Title>
      <div className="grid gap-3 md:grid-cols-3">
        <Card className="h-24" />
        <Card className="h-24" />
        <Card className="h-24" />
      </div>
    </Section>
  ),
  search: () => <input className="w-full rounded-lg border border-muted bg-white px-3 py-2" placeholder="Search" />,
  listing: () => list(['Listing A', 'Listing B', 'Listing C']),
  comparison: () => list(['Compare A', 'Compare B', 'Compare C']),
  neighborhood: () => list(['North', 'East', 'West']),
  guides: () => list(['Guide A', 'Guide B', 'Guide C']),
  agents: () => list(['Agent A', 'Agent B', 'Agent C'])
}
