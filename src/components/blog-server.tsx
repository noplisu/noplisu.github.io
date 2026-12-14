import { getAllArticles } from '@/lib/markdown'
import Blog from './blog'

export default function BlogServer() {
  return <Blog articles={getAllArticles()} />
}
