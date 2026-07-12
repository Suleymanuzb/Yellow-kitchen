import { Header } from "./components/Header";
import { CircularNumbers } from "./pages/circularNumbers";
import { Footer } from "./pages/Home/Footer";
import { Home } from "./pages/Home/Home";
import { InstagramPart } from "./pages/Home/InstagramPart";
import { MapSection } from "./pages/Home/MapSection";

export const App = () => {
    return (
        <div className=''>
            <Header />
            <Home />
            <InstagramPart />
            <CircularNumbers />
            <MapSection />
            <Footer />
        </div>
    );
};
