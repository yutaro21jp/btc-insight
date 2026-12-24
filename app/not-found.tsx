import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NotFoundContent from '@/components/NotFoundContent'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="px-4">
        <NotFoundContent />
      </main>
      <Footer />
    </>
  )
}
