import FeaturedDestinations from "../components/FeaturedDestinations";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWoks from "../components/HowItWoks";
import NavBar from "../components/Nav";
import Register from "../components/Register";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <NavBar/>
    <main className="flex-1">
      <Hero/>
      <FeaturedDestinations/>
      <HowItWoks/>
      <Register/>
    </main>
    <Footer/>
  </div>
  );
}
