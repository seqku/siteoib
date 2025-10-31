import Header from "./components/Header";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import Footer from "./components/Footer";
import TestPage from "./components/TestPage";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />
      <Hero />
      <Courses />
      <TestPage />
      <Footer />
    </main>
  );
}
