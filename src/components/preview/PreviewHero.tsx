'use client'

import { useLiveQuery } from '@sanity/preview-kit'
import { Hero } from '@/types/hero'
import { heroQuery } from '@/lib/queries/heroQuery'
import HeroSection from '../HeroSection'

export default function PreviewHero({ initialData }: { initialData: Hero }) {
  const [data] = useLiveQuery(initialData, heroQuery)
  return <HeroSection data={data} />
}