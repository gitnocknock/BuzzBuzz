import './index.css';
import { useState, useEffect, useRef } from "react";
import mapboxgl from 'mapbox-gl';
import type { Event } from './types';
import type { Club } from './types';
import { FaSearch } from "react-icons/fa";
// import ClubDashboard from './components/ClubDashboard';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function About({ setShowAbout }: { setShowAbout: (value: boolean) => void }) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setShowAbout(false), 700);
  };

  return (
    <>
      <div
        className={`
          fixed inset-0 bg-black/60 z-40
          transition-opacity duration-500
          ${closing ? 'opacity-0' : 'opacity-100'}
        `}
        onClick={handleClose}
      />

      <div
        className={`
          fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50
          w-[400px] h-[500px] bg-[#003057] shadow-2xl
          transition-all duration-800
          ${closing ? 'opacity-0 scale-95 -translate-y-4' : 'opacity-100 scale-100'}
        `}
      >
        <button
          className="absolute right-2 top-2 text-[#B3A369] hover:text-gray-200 text-2xl 
          font-light w-8 h-8 flex 
          items-center justify-center rounded-full hover:bg-white/10 transition-colors"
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
    </>
  );
}


function HoverBar({ 
  showAbout, 
  setShowAbout, 
  setShowClubsDashboard, 
  setShowEventsDashboard
}: { 
  showAbout: boolean; 
  setShowAbout: (value: boolean) => void;
  setShowClubsDashboard: (value: boolean) => void;
  setShowEventsDashboard: (value: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
   <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        absolute top-4 left-1/2 transform -translate-x-1/2 z-30  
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
        ${hovered ? 'opacity-300 translate-y-0 duration-400 delay-150' : 'opacity-0 translate-y-2 pointer-events-none duration-100 delay-100'}
      `}>
        <button 
          className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap"
          onClick={() => setShowClubsDashboard(true)}
        >
          Clubs
        </button>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap"
        onClick={() => setShowEventsDashboard(true)}>
          Events
          </button>
        <button 
          className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap"
          onClick={() => setShowAbout(!showAbout)}
        >
          About
        </button>
      </div>
    </div>
  );
}


function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const apiUrl = import.meta.env.VITE_API_URL;
  const style = import.meta.env.STYLE_KEY;

  useEffect(() => {
    fetch(`${apiUrl}/api/events/`)
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));

    if (map.current) return; 
    if (!mapContainer.current) return;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: style,
      center: [-84.3980, 33.7780],
      zoom: 16,
      maxBounds: [
        [-84.40462043851068, 33.77061294480872],
        [-84.3841625795743, 33.78113528777686],
      ]
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null; 
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current || events.length === 0) return;

    events.forEach(event => {
      if (event.lat && event.lng && map.current) {
        const el = document.createElement('div');
            el.className = 'custom-marker';
        el.style.width = '50px'; 
        el.style.height = '40px';
        el.style.backgroundImage = `url(${event.pin || `${apiUrl}/media/event_pins/pin.svg`})`;  // Use event's pin or default
        el.style.backgroundSize = 'contain';
        el.style.backgroundRepeat = 'no-repeat';
        el.style.cursor = 'pointer';

        new mapboxgl.Marker(el)
          .setLngLat([parseFloat(event.lng), parseFloat(event.lat)]) 
          .setPopup(
            new mapboxgl.Popup().setHTML(
              `<h3>${event.event_name}</h3>
               <p>${event.date} at ${event.time}</p>`
            )
          )
          .addTo(map.current);
      }
    });
  }, [events]); 

  return (
    <div id='map-container' ref={mapContainer} className="w-full h-full"></div>
  );
}

function ClubsDashBoard({ setShowClubDashboard }: { setShowClubDashboard: (value: boolean) => void }) {
  const [closing, setClosing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedClubId, setExpandedClubId] = useState<number | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setShowClubDashboard(false);
    }, 300);
  };

  const fetchClubs = async (query: string) => {
    setLoading(true);
    const startTime = Date.now();
    try {
      const url = query 
        ? `${apiUrl}/events/clubs/?search=${query}`
        : `${apiUrl}/events/clubs/`;
      
      const response = await fetch(url);
      const data = await response.json();

      const elapsedTime = Date.now() - startTime;
      const minimumLoadingTime = 800;

      if (elapsedTime < minimumLoadingTime) {
        await new Promise(resolve => setTimeout(resolve, minimumLoadingTime - elapsedTime));
      }

      setClubs(data);
    } catch (error) {
      console.error('ERROR: ', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchClubs(searchTerm);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchClubs('');
  }, []);

  return (
    <div className={`absolute top-1/2 left-12 -translate-y-1/2 
      w-[400px] h-[550px] bg-[#003057] z-50 rounded-lg
      ${closing ? 'opacity-0 transition-opacity duration-300' : ''}`}>
      
      <button
        className="absolute right-2 top-3 text-[#B3A369] hover:text-gray-200 text-2xl 
        font-light w-8 h-8 flex 
        items-center justify-center rounded-full hover:bg-white/10 transition-colors z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='pt-5 pl-5 relative py-2'>  
        <input
          type='text'
          placeholder='Search Clubs'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-70 px-4 py-2 rounded-full bg-white/10 text-[#B3A369] 
          placeholder-[#cdbc84] focus:outline-none 
          focus:border-white shadow-md shadow-black/30"/>
          
        <button 
          className='absolute w-11 h-11 bg-white rounded-full top-5 right-25 
          flex items-center justify-center shadow-lg shadow-black/50 
          cursor-pointer hover:scale-110 transition-transform'>
          <FaSearch className='text-[#B3A369] text-lg'/>
        </button>
      </div>

      <div className='px-5 py-4 overflow-y-auto h-[450px] no-scrollbar'>
        {loading ? (
          <div className='flex justify-center items-center py-15'>
            <div className='w-12 h-12 border-4 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
          </div>
        ) : clubs.length > 0 ? (
          clubs.map(club => (
            <div 
              key={club.id} 
              className={`mb-3 transition-all duration-500 ease-out ${
                expandedClubId === club.id ? 'mb-6' : ''
              }`}
            >
              <div 
                onClick={() => setExpandedClubId(expandedClubId === club.id ? null : club.id)}
                className={`bg-white/10 rounded-lg p-4 cursor-pointer transition-all duration-300
                  ${expandedClubId === club.id 
                    ? 'bg-white/20 shadow-lg shadow-black/30 ring-1 ring-[#B3A369]/30' 
                    : 'hover:bg-white/20 hover:scale-[1.02]'
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-[#B3A369] font-semibold text-lg">{club.club_name}</h3>
                    <p className="text-gray-300 text-sm mt-1">{club.club_desc}</p>
                  </div>
                  <div className={`ml-3 text-[#B3A369] transition-transform duration-300 text-xl ${
                    expandedClubId === club.id ? 'rotate-180' : ''
                  }`}>
                    ▼
                  </div>
                </div>
              </div>

              <div 
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  expandedClubId === club.id 
                    ? 'max-h-[800px] opacity-100 mt-3' 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="bg-white/15 backdrop-blur-sm rounded-lg p-5 space-y-4 border border-[#B3A369]/20 shadow-lg shadow-black/20">
                  
                  {(club as any).description && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Description
                      </p>
                      <p className='text-gray-200 text-sm leading-relaxed'>{(club as any).description}</p>
                    </div>
                  )}
                  
                  {(club as any).contact_email && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Contact
                      </p>
                      <p className='text-gray-200 text-sm'>{(club as any).contact_email}</p>
                    </div>
                  )}
                  
                  {(club as any).meeting_time && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Meetings
                      </p>
                      <p className='text-gray-200 text-sm'>{(club as any).meeting_time}</p>
                    </div>
                  )}
                  
                  {(club as any).category && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Category
                      </p>
                      <p className='text-gray-200 text-sm'>{(club as any).category}</p>
                    </div>
                  )}
                  
                  {!((club as any).description || (club as any).contact_email || (club as any).meeting_time || (club as any).category) && (
                    <p className='text-[#B3A369]/50 text-sm italic text-center py-3'>No additional information available</p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='text-[#B3A369] text-center'>No clubs found</div>
        )}
      </div>
    </div>
  );
}

function EventsDashBoard({ setShowEventsDashboard }: { setShowEventsDashboard: (value: boolean) => void }) {
  const [closing, setClosing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedEventId, setExpandedEventId] = useState<number | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setShowEventsDashboard(false);
    }, 300);
  };

  const fetchEvents = async (query: string) => {
    setLoading(true);
    const startTime = Date.now();
    try {
      const url = query 
        ? `${apiUrl}/events/?search=${query}`
        : `${apiUrl}/events/`;
      
      const response = await fetch(url);
      const data = await response.json();

      const elapsedTime = Date.now() - startTime;
      const minimumLoadingTime = 800;

      if (elapsedTime < minimumLoadingTime) {
        await new Promise(resolve => setTimeout(resolve, minimumLoadingTime - elapsedTime));
      }

      setEvents(data);
    } catch (error) {
      console.error('ERROR: ', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents(searchTerm);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchEvents('');
  }, []);



  return (
    <div className={`absolute top-1/2 left-12 -translate-y-1/2 
      w-[400px] h-[550px] bg-[#003057] z-50 rounded-lg
      ${closing ? 'opacity-0 transition-opacity duration-300' : ''}`}>
      
      <button
        className="absolute right-2 top-3 text-[#B3A369] hover:text-gray-200 text-2xl 
        font-light w-8 h-8 flex 
        items-center justify-center rounded-full hover:bg-white/10 transition-colors z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='pt-5 pl-5 relative py-2'>  
        <input
          type='text'
          placeholder='Search Events'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-70 px-4 py-2 rounded-full bg-white/10 text-[#B3A369] 
          placeholder-[#cdbc84] focus:outline-none 
          focus:border-white shadow-md shadow-black/30"/>
          
        <button 
          className='absolute w-11 h-11 bg-white rounded-full top-5 right-25 
          flex items-center justify-center shadow-lg shadow-black/50 
          cursor-pointer hover:scale-110 transition-transform'>
          <FaSearch className='text-[#B3A369] text-lg'/>
        </button>
      </div>
      <div className='px-5 py-4 overflow-y-auto h-[450px] no-scrollbar'>
        {loading ? (
          <div className='flex justify-center items-center py-15'>
            <div className='w-12 h-12 border-4 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
          </div>
        ) : events.length > 0 ? (
          events.map(event => (
            <div 
              key={event.id} 
              className={`mb-3 transition-all duration-500 ease-out ${
                expandedEventId === event.id ? 'mb-6' : ''
              }`}
            >
              <div 
                onClick={() => setExpandedEventId(expandedEventId === event.id ? null : event.id)}
                className={`bg-white/10 rounded-lg p-4 cursor-pointer transition-all duration-300
                  ${expandedEventId === event.id 
                    ? 'bg-white/20 shadow-lg shadow-black/30 ring-1 ring-[#B3A369]/30' 
                    : 'hover:bg-white/20 hover:scale-[1.02]'
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-[#B3A369] font-semibold text-lg">{event.event_name}</h3>
                    <p className="text-gray-300 text-sm mt-1">{event.desc}</p>
                  </div>
                  <div className={`ml-3 text-[#B3A369] transition-transform duration-300 text-xl ${
                    expandedEventId === event.id ? 'rotate-180' : ''
                  }`}>
                    ▼
                  </div>
                </div>
              </div>

              <div 
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  expandedEventId === event.id 
                    ? 'max-h-[800px] opacity-100 mt-3' 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="bg-white/15 backdrop-blur-sm rounded-lg p-5 space-y-4 border border-[#B3A369]/20 shadow-lg shadow-black/20">
                  
                  {(event as any).description && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Description
                      </p>
                      <p className='text-gray-200 text-sm leading-relaxed'>{(event as any).description}</p>
                    </div>
                  )}
                  
                  {(event as any).contact_email && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Contact
                      </p>
                      <p className='text-gray-200 text-sm'>{(event as any).contact_email}</p>
                    </div>
                  )}
                  
                  {(event as any).meeting_time && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Meetings
                      </p>
                      <p className='text-gray-200 text-sm'>{(event as any).meeting_time}</p>
                    </div>
                  )}
                  
                  {(event as any).category && (
                    <div className='bg-[#003057]/40 rounded-lg p-3 border-l-4 border-[#B3A369]'>
                      <p className='text-[#B3A369] text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        Category
                      </p>
                      <p className='text-gray-200 text-sm'>{(event as any).category}</p>
                    </div>
                  )}
                  
                  {!((event as any).description || (event as any).contact_email || (event as any).meeting_time || (event as any).category) && (
                    <p className='text-[#B3A369]/50 text-sm italic text-center py-3'>No additional information available</p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='text-[#B3A369] text-center'>No events found</div>
        )}
      </div>
      </div>
  );
}

function App() {
  const [showAbout, setShowAbout] = useState(false);
  const [showClubsDashboard, setShowClubsDashboard] = useState(false); 
  const [showEventsDashboard, setShowEventsDashboard] = useState(false);
  
  return (
    <div className="relative w-full h-screen">
      <Map />
      <HoverBar 
        showAbout={showAbout} 
        setShowAbout={setShowAbout}
        setShowClubsDashboard={setShowClubsDashboard}
        setShowEventsDashboard={setShowEventsDashboard} 
      />
      {showAbout && <About setShowAbout={setShowAbout}/>}
      {showClubsDashboard && <ClubsDashBoard setShowClubDashboard={setShowClubsDashboard}/>}
      {showEventsDashboard && <EventsDashBoard setShowEventsDashboard={setShowEventsDashboard}/>}
    </div>
  );
}

export default App;