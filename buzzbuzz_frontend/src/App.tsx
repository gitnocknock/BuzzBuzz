import './index.css';
import { useState, useEffect, useRef } from "react";
import mapboxgl from 'mapbox-gl';
import type { Event } from './types';
import type { Club } from './types';
import { FaSearch, FaExternalLinkAlt, FaCalendarAlt, FaMapMarkerAlt, FaMoneyBillWave, FaChevronDown, FaFilter, FaClock } from "react-icons/fa";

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
  const [activeTag, setActiveTag] = useState('All');
  const [clubs, setClubs] = useState<Club[]>([]); 
  const [loading, setLoading] = useState(false);
  const [expandedClubId, setExpandedClubId] = useState<number | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  const tags = ['All','Academic', 'Social', 'Creative', 'Sports', 'Cultural'];

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setShowClubDashboard(false);
    }, 500);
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

  const filteredClubs = clubs.filter(club => {
  if (activeTag === 'All') return true;
  
  return club.category === activeTag;
  });

  return (
    <div className={`absolute top-1/2 left-12 -translate-y-1/2 
      w-[500px] h-[650px] z-50 
      bg-[#003057]/90 backdrop-blur-xl border border-[#B3A369]/20 
      shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] rounded-2xl
      flex flex-col overflow-hidden
      ${closing ? 'animate-slide-left-fade' : 'animate-slide-right-fade'}`}>

      <button
        className="absolute right-4 top-4 text-[#B3A369] text-2xl 
        w-8 h-8 flex items-center justify-center rounded-full 
        hover:bg-[#B3A369]/10 active:scale-90 
        transition-all duration-200 ease-out z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='p-6 pb-4 relative z-10 bg-gradient-to-b from-[#003057] to-transparent'>
        <div className="flex items-end gap-3 mb-6">
          <h2 className="text-[#B3A369] font-serif text-4xl font-bold tracking-tight">Clubs</h2>
          <span className="text-[#B3A369]/60 text-sm font-medium mb-1.5 pb-0.5 border-b border-[#B3A369]/30">
            {filteredClubs.length} Active Hives
          </span>
        </div>

        <div className="relative group mb-4">
          <input
            type='text'
            placeholder='Find your hive...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3.5 pr-12 rounded-xl bg-[#001e38]/60 border border-[#B3A369]/20 
            text-[#B3A369] placeholder-[#B3A369]/30 outline-none
            focus:border-[#B3A369]/60 focus:bg-[#001e38]/80 focus:shadow-[0_0_20px_rgba(179,163,105,0.15)]
            transition-all duration-300 backdrop-blur-sm"
          />
          <div className='absolute right-4 top-1/2 -translate-y-1/2 text-[#B3A369]/50 group-focus-within:text-[#B3A369] transition-colors'>
            <FaSearch className='text-lg' />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-linear-fade">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`
                px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300
                ${activeTag === tag
                  ? 'bg-[#B3A369] text-[#003057] border-[#B3A369] shadow-[0_0_10px_rgba(179,163,105,0.4)]'
                  : 'bg-transparent text-[#B3A369]/70 border-[#B3A369]/20 hover:border-[#B3A369]/50 hover:text-[#B3A369]'
                }
              `}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className='flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-4'>
        {loading ? (
          <div className='flex flex-col justify-center items-center h-full space-y-4 min-h-[300px]'>
            <div className='w-12 h-12 border-2 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
            <p className="text-[#B3A369]/60 text-sm animate-pulse font-medium tracking-widest uppercase">Locating Swarms...</p>
          </div>
        ) : filteredClubs.length > 0 ? (
          filteredClubs.map(club => (
            <div
              key={club.id}
              className={`transition-all duration-500 ease-out group/card ${expandedClubId === club.id ? 'translate-x-1' : ''}`}
            >
              <div
                onClick={() => setExpandedClubId(expandedClubId === club.id ? null : club.id)}
                className={`
                  relative overflow-hidden
                  rounded-xl cursor-pointer transition-all duration-500 border
                  ${expandedClubId === club.id
                    ? 'bg-[#B3A369]/10 border-[#B3A369]/40 shadow-[0_8px_30px_rgba(179,163,105,0.15)]'
                    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-[#B3A369]/30 hover:shadow-lg hover:-translate-y-0.5'
                  }
                `}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                      </div>
                      <h3 className={`font-serif text-xl font-bold truncate transition-colors duration-300 leading-tight
                        ${expandedClubId === club.id ? 'text-[#B3A369]' : 'text-[#E6E6E6]'}`}>
                        {club.club_name}
                      </h3>

                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <span className="flex items-center gap-1.5 text-[#B3A369]/80 bg-[#B3A369]/10 px-2 py-1 rounded-md">
                          <FaFilter className="text-[10px]" /> {club.category}
                        </span>
                      </div>

                      {!expandedClubId && (
                        <p className="text-[#B3A369]/50 text-sm mt-3 line-clamp-2 leading-relaxed font-light">
                          {club.about}
                        </p>
                      )}
                    </div>

                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center 
                      transition-all duration-500
                      ${expandedClubId === club.id
                        ? 'bg-[#B3A369] text-[#003057] rotate-180 shadow-[0_0_15px_#B3A369]'
                        : 'bg-[#B3A369]/10 text-[#B3A369] group-hover/card:bg-[#B3A369] group-hover/card:text-[#003057]'}
                    `}>
                      <FaChevronDown className="text-xs" />
                    </div>
                  </div>
                </div>

                <div
                  className={`
                    grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${expandedClubId === club.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 space-y-5">
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B3A369]/30 to-transparent"></div>

                      {club.about && (
                        <div className="bg-[#00284a]/50 p-4 rounded-lg border border-[#B3A369]/10">
                          <p className='text-[#B3A369] text-xs font-bold uppercase tracking-widest opacity-70 mb-2 flex items-center gap-2'>
                            <span className="w-1 h-1 bg-[#B3A369] rounded-full"></span> Mission
                          </p>
                          <p className='text-[#E6E6E6]/90 text-sm leading-relaxed font-light'>{club.about}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        {club.meeting_time && (
                          <div className='bg-[#00284a]/50 rounded-lg p-3 border border-[#B3A369]/10 hover:border-[#B3A369]/30 transition-colors'>
                            <div className="flex items-center gap-2 mb-1.5">
                              <FaCalendarAlt className="text-[#B3A369]" />
                              <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70'>Meetings</p>
                            </div>
                            <p className='text-white/90 text-sm font-medium'>{club.meeting_time}</p>
                          </div>
                        )}

                        {club.time_commitment && (
                          <div className='bg-[#00284a]/50 rounded-lg p-3 border border-[#B3A369]/10 hover:border-[#B3A369]/30 transition-colors'>
                            <div className="flex items-center gap-2 mb-1.5">
                              <FaClock className="text-[#B3A369]" />
                              <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70'>Commitment</p>
                            </div>
                            <p className='text-white/90 text-sm font-medium'>{club.time_commitment}</p>
                          </div>
                        )}

                        {club.dues && (
                          <div className='bg-[#00284a]/50 rounded-lg p-3 border border-[#B3A369]/10 hover:border-[#B3A369]/30 transition-colors col-span-2'>
                            <div className="flex items-center gap-2 mb-1.5">
                              <FaMoneyBillWave className="text-[#B3A369]" />
                              <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70'>Dues</p>
                            </div>
                            <p className='text-white/90 text-sm font-medium'>{club.dues}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-3 pt-2">
                        {club.url && (
                          <a
                            href={club.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className='flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg 
                            bg-[#B3A369] text-[#003057] font-bold text-sm shadow-[0_4px_14px_rgba(179,163,105,0.4)]
                            hover:bg-[#c9b778] hover:shadow-[0_6px_20px_rgba(179,163,105,0.6)]
                            active:scale-95 transition-all duration-200'
                            onClick={(e) => e.stopPropagation()}
                          >
                            <FaExternalLinkAlt /> Visit Website
                          </a>
                        )}
                        {club.contact_email && (
                          <a
                            href={`mailto:${club.contact_email}`}
                            className='flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg 
                            bg-transparent border border-[#B3A369]/50 text-[#B3A369] font-bold text-sm
                            hover:bg-[#B3A369]/10 hover:border-[#B3A369] hover:text-white
                            active:scale-95 transition-all duration-200'
                            onClick={(e) => e.stopPropagation()}
                          >
                            Contact
                          </a>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center h-40 text-[#B3A369]/50'>
            <p className="font-serif italic text-lg">No clubs found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function EventsDashBoard({ setShowEventsDashboard }: { setShowEventsDashboard: (value: boolean) => void }) {
  const [closing, setClosing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedEventId, setExpandedEventId] = useState<number | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  const tags = ['All','Academic', 'Social', 'Creative', 'Sports', 'Cultural'];

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setShowEventsDashboard(false);
    }, 500);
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

  const filteredEvents = events.filter(event => {
    if (activeTag === 'All') return true;
    return event.event_category === activeTag;
  });

  return (
    <div className={`absolute top-1/2 left-12 -translate-y-1/2 
       w-[420px] h-[650px] z-50 
      bg-[#003057]/90 backdrop-blur-xl border border-[#B3A369]/20 
      shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] rounded-2xl
      flex flex-col overflow-hidden
      ${closing ? 'animate-slide-left-fade' : 'animate-slide-right-fade'}`}>

      <button
        className="absolute right-4 top-4 text-[#B3A369] text-2xl 
        w-8 h-8 flex items-center justify-center rounded-full 
        hover:bg-[#B3A369]/10 active:scale-90 
        transition-all duration-200 ease-out z-20"
        onClick={handleClose}
      >
        &times;
      </button>

      <div className='p-6 pb-4 relative z-10 bg-gradient-to-b from-[#003057] to-transparent'>
        <div className="flex items-end gap-3 mb-6">
          <h2 className="text-[#B3A369] font-serif text-4xl font-bold tracking-tight">Events</h2>
          <span className="text-[#B3A369]/60 text-sm font-medium mb-1.5 pb-0.5 border-b border-[#B3A369]/30">
            {filteredEvents.length} Upcoming
          </span>
        </div>

        <div className="relative group mb-4">
          <input
            type='text'
            placeholder='Search Events...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3.5 pr-12 rounded-xl bg-[#001e38]/60 border border-[#B3A369]/20 
            text-[#B3A369] placeholder-[#B3A369]/30 outline-none
            focus:border-[#B3A369]/60 focus:bg-[#001e38]/80 focus:shadow-[0_0_20px_rgba(179,163,105,0.15)]
            transition-all duration-300 backdrop-blur-sm"
          />
          <div className='absolute right-4 top-1/2 -translate-y-1/2 text-[#B3A369]/50 group-focus-within:text-[#B3A369] transition-colors'>
            <FaSearch className='text-lg' />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-linear-fade">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`
                px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300
                ${activeTag === tag
                  ? 'bg-[#B3A369] text-[#003057] border-[#B3A369] shadow-[0_0_10px_rgba(179,163,105,0.4)]'
                  : 'bg-transparent text-[#B3A369]/70 border-[#B3A369]/20 hover:border-[#B3A369]/50 hover:text-[#B3A369]'
                }
              `}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className='flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-4'>
        {loading ? (
          <div className='flex flex-col justify-center items-center h-full space-y-4 min-h-[300px]'>
            <div className='w-12 h-12 border-2 border-[#B3A369] border-t-transparent rounded-full animate-spin'></div>
            <p className="text-[#B3A369]/60 text-sm animate-pulse font-medium tracking-widest uppercase">Finding Swarms...</p>
          </div>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div
              key={event.id}
              className={`transition-all duration-500 ease-out group/card ${expandedEventId === event.id ? 'translate-x-1' : ''}`}
            >
              <div
                onClick={() => setExpandedEventId(expandedEventId === event.id ? null : event.id)}
                className={`
                  relative overflow-hidden
                  rounded-xl cursor-pointer transition-all duration-500 border
                  ${expandedEventId === event.id
                    ? 'bg-[#B3A369]/10 border-[#B3A369]/40 shadow-[0_8px_30px_rgba(179,163,105,0.15)]'
                    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-[#B3A369]/30 hover:shadow-lg hover:-translate-y-0.5'
                  }
                `}
              >
                <div className="p-5">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-14 rounded-xl 
                       bg-[#003057] border border-[#B3A369]/30 shadow-inner">
                      <span className="text-[#B3A369]/60 text-[10px] uppercase font-bold tracking-wider">
                        {event.start_date ? new Date(event.start_date).toLocaleString('default', { month: 'short' }) : 'TBD'}
                      </span>
                      <span className="text-[#B3A369] text-xl font-bold font-serif leading-none mt-0.5">
                        {event.start_date ? new Date(event.start_date).getDate() : '--'}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 pt-1">
                      <h3 className={`font-serif text-lg font-bold truncate transition-colors duration-300 leading-tight mb-1
                          ${expandedEventId === event.id ? 'text-[#B3A369]' : 'text-[#E6E6E6]'}`}>
                        {event.event_name}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <span className='w-1.5 h-1.5 bg-[#B3A369] rounded-full'></span>
                        <p className="text-[#B3A369]/70 text-sm truncate font-medium">{event.club_name}</p>
                      </div>
                      
                       <div className="flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1.5 text-[#B3A369]/80 bg-[#B3A369]/10 px-2 py-0.5 rounded-md">
                          <FaFilter className="text-[9px]" /> {event.event_category || 'General'}
                        </span>
                      </div>
                    </div>

                    <div className={`
                      flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center 
                      transition-all duration-500 self-center
                      ${expandedEventId === event.id
                        ? 'bg-[#B3A369] text-[#003057] rotate-180 shadow-[0_0_15px_#B3A369]'
                        : 'bg-[#B3A369]/10 text-[#B3A369] group-hover/card:bg-[#B3A369] group-hover/card:text-[#003057]'}
                    `}>
                      <FaChevronDown className="text-xs" />
                    </div>
                  </div>
                </div>


                <div
                  className={`
                    grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${expandedEventId === event.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 space-y-5">
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B3A369]/30 to-transparent"></div>

                      {event.desc && (
                        <div className="bg-[#00284a]/50 p-4 rounded-lg border border-[#B3A369]/10">
                          <p className='text-[#B3A369] text-xs font-bold uppercase tracking-widest opacity-70 mb-2'>Event Details</p>
                          <p className='text-[#E6E6E6]/90 text-sm leading-relaxed font-light'>{event.desc}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        <div className='bg-[#00284a]/50 rounded-lg p-3 border border-[#B3A369]/10 hover:border-[#B3A369]/30 transition-colors'>
                          <div className="flex items-center gap-2 mb-1.5">
                            <FaClock className="text-[#B3A369]" />
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70'>Time</p>
                          </div>
                          <p className='text-white/90 text-sm font-medium'>
                            {event.time_start || 'TBD'} - {event.time_end || 'TBD'}
                          </p>
                        </div>

                        <div className='bg-[#00284a]/50 rounded-lg p-3 border border-[#B3A369]/10 hover:border-[#B3A369]/30 transition-colors'>
                          <div className="flex items-center gap-2 mb-1.5">
                            <FaMapMarkerAlt className="text-[#B3A369]" />
                            <p className='text-[#B3A369] text-[10px] font-bold uppercase tracking-widest opacity-70'>Location</p>
                          </div>
                          <p className='text-white/90 text-sm font-medium'>{event.event_location || 'TBD'}</p>
                        </div>
                      </div>

                      <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg 
                            bg-[#B3A369]/10 border border-[#B3A369]/30 text-[#B3A369] font-bold text-sm
                            hover:bg-[#B3A369] hover:text-[#003057] hover:shadow-[0_0_20px_rgba(179,163,105,0.4)]
                            active:scale-95 transition-all duration-200">
                        <FaCalendarAlt /> Add to Calendar
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center h-40 text-[#B3A369]/50'>
            <p className="font-serif italic text-lg">No events found in this category.</p>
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