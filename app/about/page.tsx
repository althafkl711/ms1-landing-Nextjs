import type { Metadata } from 'next'
import AboutSection from '@/components/sections/AboutSection'
export const metadata: Metadata = { title: 'About Us' }
export default function Page() { return <AboutSection /> }