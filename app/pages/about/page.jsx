import Card from "@/app/components/Card";
import CardList from "@/app/components/CardList";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import ImageGrid from "@/app/components/ImageGrid";

export default function About() {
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