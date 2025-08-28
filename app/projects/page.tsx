import type { Metadata } from 'next'
import ProjectsSection from '@/components/sections/ProjectsSection'
export const metadata: Metadata = { title: 'Projects' }
export default function Page() { return <ProjectsSection /> }