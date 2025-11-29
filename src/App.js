import './App.css';
import LastPage from './LastPage';
import MarriageCarousel from './MarriageCarousel';
// import Header from './Header';
import Opening from './Opening';
import VenueShowcase from './venusShowcase';
import Footer from './Footer';

function App() {
  return (
    <>
    {/* <Header></Header> */}
    <Opening></Opening>
    <MarriageCarousel></MarriageCarousel>
    <VenueShowcase></VenueShowcase>
    <LastPage></LastPage>
    <Footer></Footer>
    </>
  )
}

export default App;
