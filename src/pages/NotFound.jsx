import { ArrowRight } from 'lucide-react'
import { LinkButton, PageHero } from '../ui'

export default function NotFound() {
  return (
    <PageHero title="This page does not exist." copy="The address may have changed. The home page links to everything on this site.">
      <LinkButton to="/" variant="light">Go to the home page <ArrowRight size={16} /></LinkButton>
    </PageHero>
  )
}
