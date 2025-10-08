import './index.css';
import { useState, useEffect, useRef } from "react";
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function About({ setShowAbout }: { setShowAbout: (value: boolean) => void }) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setShowAbout(false), 700);
  };

  return (
    <div
  className={`
    relative w-[400px] h-[500px] bg-[#003057]
    transition-all duration-500
    ${closing ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'}
  `}
>
  <button
    className="absolute right-1 text-[#B3A369] hover:text-gray-200 text-2xl font-light w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
    onClick={handleClose}
  >
    &times;
  </button>

  <div className="flex flex-col items-center justify-center h-full px-10">
        <div className='text-[#B3A369] font-serif font-bold text-6xl text-center leading-none mb-6'>
          <p>Buzz</p>
          <p>Buzz</p>
        </div>
        
        <div className="text-[#B3A369] font-serif text-center text-lg leading-relaxed max-w-xs">
          Welcome to BuzzBuzz! 🎉 Stay in the loop and feel the campus energy come alive! 
          Finding clubs, events, and things to do has never been this easy. 
          Skip the flyers and group chats — just open BuzzBuzz, see what's buzzing, and join the fun! 🐝
        </div>
      </div>
  </div>
  );
}


function HoverBar({ showAbout, setShowAbout }: { showAbout: boolean; setShowAbout: (value: boolean) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
   <div
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  className={`
    absolute top-4 left-1/2 transform -translate-x-1/2 z-50  
    flex items-center justify-center
    bg-[#003057] rounded-full
    transition-all duration-500 ease-in-out
    ${hovered ? 'w-64 h-10 px-5' : 'w-16 h-6 px-2'}
  `}
>

      <div className={`absolute right-2 transition-opacity duration-200 
        ${hovered ? 'opacity-0' : 'opacity-100'}`}>
        <div className='absolute w-3 h-3 bg-[#B3A369] rounded-full animate-slow-ping opacity-75'></div>
        <div className='w-3 h-3 bg-[#B3A369] rounded-full relative z-10 shadow-lg shadow-[#B3A369]/50'></div>
      </div>

      <div className={`
        flex gap-6 w-full justify-center font-mono
        transition-all
        ${hovered ? 'opacity-300 translate-y-0 duration-500 delay-150' : 'opacity-0 translate-y-2 pointer-events-none duration-100 delay-100'}
      `}>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap">Clubs</button>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap">Events</button>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap"
        onClick={() => setShowAbout(!showAbout)}>About</button>
      </div>
    </div>
  );
}



function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return; 
    if (!mapContainer.current) return;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/nocknock18/cmgffwdcb000301s3eg6nfk5j',
      center: [-84.3980, 33.7780], // [longitude, latitude]
      zoom: 16,
      maxBounds: [
    [-84.40462043851068, 33.77061294480872], // southwest corner [lng, lat]
    [-84.3841625795743, 33.78113528777686], // northeast corner [lng, lat]
  ]
});

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null; 
      }
    };
  }, []);

  return (
    <div id='map-container' ref={mapContainer} className="w-full h-full"></div>
  );
}

function App() {
  const [showAbout, setShowAbout] = useState(false);
  return (
    <div className="relative w-full h-screen">
      <Map />
      <HoverBar showAbout={showAbout} setShowAbout={setShowAbout} />
      {showAbout && (
        <div className="absolute top-30 left-1/2 transform -translate-x-1/2 z-50">
          <About setShowAbout={setShowAbout}/>
        </div>
      )}
    </div>
  );
}

export default App;