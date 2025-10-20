import Header from "./components/Header";
import Hero from "./components/Hero";
import ImageGrid from "./components/ImageGrid";
import CardList from "./components/CardList";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <ImageGrid />
      <CardList />
      <Footer />
    </div>
  );
}
