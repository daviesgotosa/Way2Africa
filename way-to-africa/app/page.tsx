import Navbar from "@/components/layout/navbar";
import DestinationCards from "@/components/homepage/DestinationCards";
import Hero from "@/components/homepage/Hero";

export default function Home() {
  return (
    <main className="min-h-full flex-1 bg-background">
      <Navbar />
      <Hero />
      <DestinationCards />
    </main>
  );
}
