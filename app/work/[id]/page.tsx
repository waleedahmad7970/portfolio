import { Header } from '@/components/header'
import { WorkDetail } from '@/components/work-detail'

export default async function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <main className="min-h-screen">
      <Header />
      <WorkDetail id={id} />
    </main>
  )
}
