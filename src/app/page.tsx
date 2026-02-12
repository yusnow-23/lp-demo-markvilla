import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import Concept from "@/components/home/Concept";
import FeatureGrid from "@/components/home/FeatureGrid";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Header />
      <Hero />
      <Concept />
      <FeatureGrid
        id="rooms"
        title="Luxury Suite"
        subtitle="Guest Room"
        description="諏訪湖を一望できる開放的なリビングと、木の温もりを感じる寝室。洗練されたインテリアと調和するモダンな空間で、心安らぐひとときを。"
        imageSrc="/images/room.jpg"
        linkHref="#rooms"
      />
      <FeatureGrid
        id="dining"
        title="Private Dining"
        subtitle="Cuisine"
        description="地元の旬の食材をふんだんに使用した、専属シェフによる特別コース。お部屋でゆっくりと味わう、プライベートな食体験をご提供します。"
        imageSrc="/images/dining.jpg"
        isReversed
        linkHref="#dining"
      />
      <div className="h-32 bg-off-white" /> {/* Spacer */}
      <Footer />
    </main>
  );
}
