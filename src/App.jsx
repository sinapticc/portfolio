import "./App.css";
import { Hero } from "./pages/Hero";
import { About } from "./pages/About";
import { Portfolio } from "./pages/Portfolio";
import { Stack } from "./pages/Stack";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Stack />
      <Footer />
    </>
  );
};

export default App;
