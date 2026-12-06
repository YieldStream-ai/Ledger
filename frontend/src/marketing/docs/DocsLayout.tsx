import { Outlet } from 'react-router'
import { Container } from '../components/ui/Container'
import { DocsSidebar } from './DocsSidebar'

export default function DocsLayout() {
  return (
    <Container className="pt-16">
      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <DocsSidebar />
        <div className="min-w-0 pt-6 pb-20 lg:pt-12">
          <Outlet />
        </div>
      </div>
    </Container>
  )
}
