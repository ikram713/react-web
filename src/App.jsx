import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Working from "./sections/Working";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content should grow to push footer down */}
      <main className="flex-grow">
        <Header />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Working />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer always at the bottom */}
      <Footer />
    </div>
  );
}

export default App;
