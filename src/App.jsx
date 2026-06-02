import { BrowserRouter, Routes , Route } from 'react-router-dom'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Favorites from './pages/Favorites';
import MyTrip from './pages/MyTrip';
import ExploreMap from './pages/ExploreMap';


export default function App() {
  return (
     <>
     <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/my-trip" element={<MyTrip />} />
        <Route path="/map" element={<ExploreMap />}/>
      </Routes>
     </BrowserRouter>
  
     
      
     </>
  );
}
