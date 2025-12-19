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
          fixed inset-0 bg-black/60 backdrop-blur-sm z-40
          transition-all duration-500 ease-out
          ${closing ? 'opacity-0' : 'opacity-100'}
        `}
        onClick={handleClose}
      />

      <div
        className={`
          fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50
          w-[450px] h-[550px] 
          bg-[#003057]/90 backdrop-blur-md 
          rounded-2xl border border-[#B3A369]/30
          shadow-[0_20px_50px_rgba(0,0,0,0.5)]
          transition-all duration-800 cubic-bezier(0.22, 1, 0.36, 1)
          ${closing ? 'opacity-0 scale-90 translate-y-8' : 'opacity-100 scale-100'}
        `}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#B3A369]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#B3A369]/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

        <button
          className="absolute right-4 top-4 text-[#B3A369] 
          text-3xl font-light w-10 h-10 flex items-center justify-center 
          rounded-full hover:bg-[#B3A369]/10 active:scale-95 transition-all duration-300 z-10"
          onClick={handleClose}
        >
          &times;
        </button>

        <div className="flex flex-col items-center justify-center h-full px-12 relative z-0 pb-12">
          <div className='flex flex-col items-center mb-6 animate-slide-up-fade'>
            <div className="relative">
              <span className="absolute -inset-1 blur-lg bg-[#B3A369]/30 rounded-full"></span>
              <div className='relative text-[#B3A369] font-serif font-bold text-7xl text-center leading-[0.85] tracking-tight drop-shadow-2xl'>
                <p>Buzz</p>
                <p>Buzz</p>
              </div>
            </div>
          </div>

          <div className="text-[#B3A369] font-serif text-center text-xl leading-relaxed max-w-xs mb-6
            opacity-0 animate-slide-up-fade [animation-delay:200ms]">
            <span className="italic opacity-80">Find your Swarm.</span>
          </div>

          <div className="w-full mt-4 text-center opacity-0 animate-slide-up-fade [animation-delay:400ms]">
            <p className="text-[#B3A369] font-serif text-lg leading-relaxed italic opacity-80">
              Navigate the map to discover campus life.
            </p>
            <p className="text-[#B3A369] font-serif text-base mt-2 opacity-60">
              Click on pins for details or use the dashboard to search for specific clubs and events.
            </p>
          </div>

          <div className="absolute bottom-6 text-center opacity-0 animate-fade-in [animation-delay:800ms] w-full px-8">
            <p className="text-[#B3A369]/40 font-serif text-xs leading-relaxed">
              Questions or Inquiries? <br />
              <span className="underline hover:text-[#B3A369]/80 transition-colors cursor-pointer">support@buzzbuzz.gatech.edu</span>
            </p>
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
        absolute top-6 left-1/2 transform -translate-x-1/2 z-30  
        flex items-center justify-center
        bg-[#003057]/90 backdrop-blur-md
        border border-[#B3A369]/30
        shadow-[0_8px_32px_rgba(0,0,0,0.3)]
        rounded-full
        transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
        ${hovered ? 'w-80 h-14 px-6' : 'w-24 h-8 px-2'}
      `}
    >
      <div className={`absolute right-3 transition-all duration-500 ease-in-out flex items-center
        ${hovered ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}>
        <div className="relative">
          <div className='absolute -inset-1 bg-[#B3A369] rounded-full animate-ping opacity-75'></div>
          <div className='w-2 h-2 bg-[#B3A369] rounded-full relative z-10 shadow-[0_0_8px_#B3A369]'></div>
        </div>
      </div>

      <div className={`
        flex items-center justify-between w-full
        transition-all duration-500 ease-out
        ${hovered ? 'opacity-100 translate-y-0 delay-100' : 'opacity-0 translate-y-4 pointer-events-none'}
      `}>
        <button
          className="group relative px-3 py-1 text-sm font-medium transition-colors"
          onClick={() => setShowClubsDashboard(true)}
        >
          <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">Clubs</span>
          <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
        </button>

        <div className="w-px h-4 bg-[#B3A369]/20"></div>

        <button
          className="group relative px-3 py-1 text-sm font-medium transition-colors"
          onClick={() => setShowEventsDashboard(true)}
        >
          <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">Events</span>
          <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
        </button>

        <div className="w-px h-4 bg-[#B3A369]/20"></div>

        <button
          className="group relative px-3 py-1 text-sm font-medium transition-colors"
          onClick={() => setShowAbout(!showAbout)}
        >
          <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">About</span>
          <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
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
        el.className = 'group relative cursor-pointer';

        el.innerHTML = `
          <div class="relative flex items-center justify-center w-12 h-12 transition-transform duration-300 hover:scale-110 hover:-translate-y-2">
            <div class="absolute inset-0 bg-[#B3A369] rounded-full opacity-0 group-hover:animate-ping"></div>
            
            <div class="absolute inset-0 border-2 border-[#B3A369] rounded-full bg-[#003057] shadow-lg"></div>
            
            <div class="absolute inset-1 rounded-full overflow-hidden bg-[#003057] flex items-center justify-center p-1.5">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full text-[#B3A369]">
                <path d="M18.5 9c0.8 0 1.5 0.7 1.5 1.5 0 0.8-0.7 1.5-1.5 1.5 -1.2 0-2.2-0.7-2.7-1.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M5.5 9c-0.8 0-1.5 0.7-1.5 1.5 0 0.8 0.7 1.5 1.5 1.5 1.2 0 2.2-0.7 2.7-1.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M12 17c2.209 0 4-1.791 4-4s-1.791-4-4-4 -4 1.791-4 4 1.791 4 4 4z" fill="currentColor"/>
                <circle cx="12" cy="6" r="2.5" fill="currentColor"/>
                <path d="M12 17v2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M10 11h4" stroke="#003057" stroke-width="1" stroke-linecap="round"/>
                <path d="M10 13h4" stroke="#003057" stroke-width="1" stroke-linecap="round"/>
                <path d="M10 15h4" stroke="#003057" stroke-width="1" stroke-linecap="round"/>
              </svg>
            </div>
            
            <div class="absolute -bottom-1 w-3 h-3 bg-[#B3A369] rotate-45 transform origin-center border border-[#003057]"></div>
          </div>
        `;

        new mapboxgl.Marker(el)
          .setLngLat([parseFloat(event.lng), parseFloat(event.lat)])
          .setPopup(
            new mapboxgl.Popup({ offset: 25, closeButton: true, className: 'custom-popup' }).setHTML(
              `<div class="bg-[#003057] text-[#B3A369] p-4 pr-7 rounded-lg border border-[#B3A369] shadow-2xl min-w-[220px] max-w-[280px] animate-slide-up-fade">
                <h3 class="font-bold text-lg mb-1 leading-tight break-words">${event.event_name}</h3>
                <p class="text-[10px] text-[#B3A369]/60 font-mono mb-2 uppercase tracking-wider">${event.start_date || 'Date TBD'} • ${event.time_start || 'Time TBD'}</p>
                <div class="flex items-start gap-2 pt-2 border-t border-[#B3A369]/20">
                  <span class="w-1.5 h-1.5 bg-[#B3A369] rounded-full mt-1.5 flex-shrink-0"></span>
                  <h2 class="text-xs font-semibold text-white leading-normal break-words"> ${event.club_name} </h2>
                </div>
               </div>`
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
        ? `${apiUrl}/api/clubs/?search=${query}`
        : `${apiUrl}/api/clubs/`;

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
      w-[480px] h-[600px] z-50 
      bg-[#003057]/95 backdrop-blur-xl border border-[#B3A369]/20 shadow-2xl rounded-2xl
      ${closing ? 'opacity-0 scale-95 transition-all duration-300' : 'animate-slide-right-fade'}`}>

      <button
        className="absolute right-3 top-3 text-[#B3A369] text-2xl 
        w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#B3A369]/10 transition-colors z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='p-6 pb-2 relative z-10'>
        <h2 className="text-[#B3A369] font-serif text-3xl font-bold mb-4 ml-1">Clubs</h2>
        <div className="relative group">
          <input
            type='text'
            placeholder='Search Clubs...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 pr-12 rounded-xl bg-[#003057]/50 border border-[#B3A369]/30 
            text-[#B3A369] placeholder-[#B3A369]/40 outline-none
            focus:border-[#B3A369] focus:shadow-[0_0_15px_rgba(179,163,105,0.2)]
            transition-all duration-300"
          />
          <div className='absolute right-4 top-1/2 -translate-y-1/2 text-[#B3A369]/70 group-focus-within:text-[#B3A369] transition-colors'>
            <FaSearch className='text-lg' />
          </div>
        </div>
      </div>

      <div className='px-4 pb-4 overflow-y-auto h-[460px] no-scrollbar space-y-3 mask-image-linear-to-b'>
        {loading ? (
          <div className='flex flex-col justify-center items-center py-20 space-y-4'>
            <div className='w-10 h-10 border-2 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
            <p className="text-[#B3A369]/60 text-sm animate-pulse">Loading Swarms...</p>
          </div>
        ) : clubs.length > 0 ? (
          clubs.map(club => (
            <div
              key={club.id}
              className={`transition-all duration-500 ease-out group ${expandedClubId === club.id ? '' : ''
                }`}
            >
              <div
                onClick={() => setExpandedClubId(expandedClubId === club.id ? null : club.id)}
                className={`
                  relative overflow-hidden
                  rounded-xl p-4 cursor-pointer transition-all duration-300 border
                  ${expandedClubId === club.id
                    ? 'bg-[#B3A369]/10 border-[#B3A369]/40 shadow-[0_0_20px_rgba(179,163,105,0.1)]'
                    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-[#B3A369]/20'
                  }
                `}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-lg truncate transition-colors ${expandedClubId === club.id ? 'text-[#B3A369]' : 'text-[#B3A369]/90'
                      }`}>{club.club_name}</h3>
                    {!expandedClubId && (
                      <p className="text-[#B3A369]/60 text-sm mt-0.5 truncate">{club.about}</p>
                    )}
                  </div>
                  <div className={`text-[#B3A369]/50 transition-all duration-300 flex-shrink-0 ${expandedClubId === club.id ? 'rotate-180 text-[#B3A369]' : 'group-hover:text-[#B3A369]'
                    }`}>
                    ▼
                  </div>
                </div>

                <div
                  className={`
                    grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${expandedClubId === club.id ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'}
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 pt-2 border-t border-[#B3A369]/10">
                      {(club as any).about && (
                        <div className='space-y-1'>
                          <p className='text-[#B3A369] text-xs font-bold uppercase tracking-widest opacity-70'>About</p>
                          <p className='text-[#B3A369]/90 text-sm leading-relaxed font-light'>{(club as any).about}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        {(club as any).meeting_time && (
                          <div className='bg-[#003057]/40 rounded-lg p-2.5 border border-[#B3A369]/10'>
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1'>Meetings</p>
                            <p className='text-white/90 text-sm'>{(club as any).meeting_time}</p>
                          </div>
                        )}

                        {(club as any).time_commitment && (
                          <div className='bg-[#003057]/40 rounded-lg p-2.5 border border-[#B3A369]/10'>
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1'>Time Commitment</p>
                            <p className='text-white/90 text-sm'>{(club as any).time_commitment}</p>
                          </div>
                        )}

                        {(club as any).dues && (
                          <div className='bg-[#003057]/40 rounded-lg p-2.5 border border-[#B3A369]/10 col-span-2'>
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1'>Dues</p>
                            <p className='text-white/90 text-sm'>{(club as any).dues}</p>
                          </div>
                        )}
                      </div>

                      {(club as any).url && (
                        <div className='space-y-1'>
                          <p className='text-[#B3A369]/50 text-xs'>Website</p>
                          <a
                            href={(club as any).url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className='text-[#B3A369] text-sm font-medium hover:text-white transition-colors break-all underline'
                          >
                            {(club as any).url}
                          </a>
                        </div>
                      )}

                      {(club as any).contact_email && (
                        <div className='space-y-1'>
                          <p className='text-[#B3A369]/50 text-xs'>Contact</p>
                          <a
                            href={`mailto:${(club as any).contact_email}`}
                            className='text-[#B3A369] text-sm font-medium hover:text-white transition-colors break-all'
                          >
                            {(club as any).contact_email}
                          </a>
                        </div>
                      )}

                      {!((club as any).about || (club as any).meeting_time || (club as any).dues || (club as any).time_commitment
                        || (club as any).url || (club as any).contact_email) && (
                          <p className='text-[#B3A369]/40 text-sm italic text-center py-2'>No additional details available</p>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center h-40 text-[#B3A369]/50'>
            <p>No clubs found</p>
          </div>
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
        ? `${apiUrl}/api/events/?search=${query}`
        : `${apiUrl}/api/events/`;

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
       w-[420px] h-[600px] z-50 
      bg-[#003057]/95 backdrop-blur-xl border border-[#B3A369]/20 shadow-2xl rounded-2xl
      ${closing ? 'opacity-0 scale-95 transition-all duration-300' : 'animate-slide-right-fade'}`}>

      <button
        className="absolute right-3 top-3 text-[#B3A369] text-2xl 
        w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#B3A369]/10 transition-colors z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='p-6 pb-2 relative z-10'>
        <h2 className="text-[#B3A369] font-serif text-3xl font-bold mb-4 ml-1">Events</h2>
        <div className="relative group">
          <input
            type='text'
            placeholder='Search Events...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 pr-12 rounded-xl bg-[#003057]/50 border border-[#B3A369]/30 
            text-[#B3A369] placeholder-[#B3A369]/40 outline-none
            focus:border-[#B3A369] focus:shadow-[0_0_15px_rgba(179,163,105,0.2)]
            transition-all duration-300"
          />
          <div className='absolute right-4 top-1/2 -translate-y-1/2 text-[#B3A369]/70 group-focus-within:text-[#B3A369] transition-colors'>
            <FaSearch className='text-lg' />
          </div>
        </div>
      </div>

      <div className='px-4 pb-4 overflow-y-auto h-[460px] no-scrollbar space-y-3 mask-image-linear-to-b'>
        {loading ? (
          <div className='flex flex-col justify-center items-center py-20 space-y-4'>
            <div className='w-10 h-10 border-2 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
            <p className="text-[#B3A369]/60 text-sm animate-pulse">Finding Swarms...</p>
          </div>
        ) : events.length > 0 ? (
          events.map(event => (
            <div
              key={event.id}
              className={`transition-all duration-500 ease-out group ${expandedEventId === event.id ? '' : ''
                }`}
            >
              <div
                onClick={() => setExpandedEventId(expandedEventId === event.id ? null : event.id)}
                className={`
                  relative overflow-hidden
                  rounded-xl p-4 cursor-pointer transition-all duration-300 border
                  ${expandedEventId === event.id
                    ? 'bg-[#B3A369]/10 border-[#B3A369]/40 shadow-[0_0_20px_rgba(179,163,105,0.1)]'
                    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-[#B3A369]/20'
                  }
                `}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-lg truncate transition-colors ${expandedEventId === event.id ? 'text-[#B3A369]' : 'text-[#B3A369]/90'
                      }`}>{event.event_name}</h3>
                    {!expandedEventId && (
                      <div className="flex items-center gap-2 mt-1">
                        <span className='w-1.5 h-1.5 bg-[#B3A369]/60 rounded-full'></span>
                        <p className="text-[#B3A369]/60 text-sm truncate">{event.club_name}</p>
                      </div>
                    )}
                  </div>
                  <div className={`text-[#B3A369]/50 transition-all duration-300 flex-shrink-0 ${expandedEventId === event.id ? 'rotate-180 text-[#B3A369]' : 'group-hover:text-[#B3A369]'
                    }`}>
                    ▼
                  </div>
                </div>

                <div
                  className={`
                    grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${expandedEventId === event.id ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'}
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 pt-2 border-t border-[#B3A369]/10">
                      {(event as any).desc && (
                        <div className='space-y-1'>
                          <p className='text-[#B3A369] text-xs font-bold uppercase tracking-widest opacity-70'>Description</p>
                          <p className='text-[#B3A369]/90 text-sm leading-relaxed font-light'>{(event as any).desc}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        {(event as any).time_start && (
                          <div className='bg-[#003057]/60 rounded-lg p-2.5 border border-[#B3A369]/10'>
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1'>Start</p>
                            <p className='text-white/90 text-sm'>{(event as any).time_start}</p>
                          </div>
                        )}

                        {(event as any).time_end && (
                          <div className='bg-[#003057]/60 rounded-lg p-2.5 border border-[#B3A369]/10'>
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1'>End</p>
                            <p className='text-white/90 text-sm'>{(event as any).time_end}</p>
                          </div>
                        )}
                      </div>

                      {(event as any).club_name && (
                        <div className='flex items-center justify-between text-xs pt-2'>
                          <span className='text-[#B3A369] font-bold'>Host Organization</span>
                          <span className='text-[#B3A369] font-medium'>{(event as any).club_name}</span>
                        </div>
                      )}

                      {(event as any).event_location && (
                        <div className='flex items-center justify-between text-xs pt-2'>
                          <span className='text-[#B3A369] font-bold'>Event Location</span>
                          <span className='text-[#B3A369] font-medium'>{(event as any).event_location}</span>
                        </div>
                      )}

                      {!((event as any).desc || (event as any).club_name || (event as any).time_start || (event as any).time_end
                      || (event as any).event_location) && (
                        <p className='text-[#B3A369]/40 text-sm italic text-center py-2'>No additional details</p>
                      )}

                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center h-40 text-[#B3A369]/50'>
            <p>No events found</p>
          </div>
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
      {showAbout && <About setShowAbout={setShowAbout} />}
      {showClubsDashboard && <ClubsDashBoard setShowClubDashboard={setShowClubsDashboard} />}
      {showEventsDashboard && <EventsDashBoard setShowEventsDashboard={setShowEventsDashboard} />}
    </div>
  );
}

export default App;