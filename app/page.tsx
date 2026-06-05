'use client'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import GuaranteeSection from '@/components/GuaranteeSection'
import ScienceSection from '@/components/ScienceSection'
import StatementSection from '@/components/StatementSection'
import HowToUseSection from '@/components/HowToUseSection'
import PackContentsSection from '@/components/PackContentsSection'
import TimelineSection from '@/components/TimelineSection'
import ComparisonSection from '@/components/ComparisonSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import MythSection from '@/components/MythSection'
import FaqSection from '@/components/FaqSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  const router = useRouter()
  const goToProducts = () => router.push('/produits')

  return (
    <>
      <Header onOrder={goToProducts} />
      <main>
        <Hero onOrder={goToProducts} />
        <GuaranteeSection />
        <ScienceSection />
        <StatementSection />
        <HowToUseSection onOrder={goToProducts} />
        <PackContentsSection />
        <TimelineSection onOrder={goToProducts} />
        <ComparisonSection />
        <TestimonialsSection />
        <MythSection onOrder={goToProducts} />
        <FaqSection />
      </main>
      <Footer onOrder={goToProducts} />
    </>
  )
}
