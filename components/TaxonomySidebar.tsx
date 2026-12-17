import BitcoinBeginnerSeriesBanner from '@/components/BitcoinBeginnerSeriesBanner'
import TaxonomyPanel from '@/components/TaxonomyPanel'
import { getAllTerms, rankTags } from '@/lib/posts'

export default function TaxonomySidebar() {
  return (
    <TaxonomyPanel categories={getAllTerms('categories')} tags={rankTags()}>
      <BitcoinBeginnerSeriesBanner />
    </TaxonomyPanel>
  )
}
