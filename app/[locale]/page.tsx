import type { Metadata } from 'next'
import HomeSection from '../../components/sections/HomeSection'

export const metadata: Metadata = {
  title: 'Home',
}

export default function Page() {
  return <HomeSection />
}