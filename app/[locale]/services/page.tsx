import type { Metadata } from 'next'
import ServicesSection from '@/components/sections/ServicesSection'
export const metadata: Metadata = { title: 'Services' }
export default function Page() { return <ServicesSection /> }