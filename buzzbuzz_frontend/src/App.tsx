import { useState } from "react";
import './index.css';
import Map from "./components/Map";
import HoverBar from "./components/HoverBar";
import About from "./components/About";
import ClubsDashBoard from "./components/ClubsDashboard";
import EventsDashBoard from "./components/EventsDashboard";

function App() {
  const [showAbout, setShowAbout] = useState(false);
  const [showClubsDashboard, setShowClubsDashboard] = useState(false);
  const [showEventsDashboard, setShowEventsDashboard] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);

  return (
    <div className="relative w-full h-screen">
      <Map selectedLocation={selectedLocation} />
      <HoverBar
        showAbout={showAbout}
        setShowAbout={setShowAbout}
        setShowClubsDashboard={setShowClubsDashboard}
        setShowEventsDashboard={setShowEventsDashboard}
      />
      {showAbout && <About setShowAbout={setShowAbout} />}
      {showClubsDashboard && <ClubsDashBoard setShowClubDashboard={setShowClubsDashboard} />}
      {showEventsDashboard && (
        <EventsDashBoard
          setShowEventsDashboard={setShowEventsDashboard}
          onEventClick={(loc) => setSelectedLocation(loc)}
        />
      )}
    </div>
  );
}

export default App;