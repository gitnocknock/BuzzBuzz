import { useState, useEffect, useRef } from "react";
import type { Event } from '../types';
import { FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaChevronDown, FaFilter, FaClock } from "react-icons/fa";
import { google } from "calendar-link";

const EventSkeleton = () => (
    <div className="relative overflow-hidden rounded-xl border border-[#B3A369]/10 bg-white/5 p-5">
        <div className="flex gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#003057] border border-[#B3A369]/20 shadow-inner shimmer"></div>
            <div className="flex-1 pt-1 space-y-3">
                <div className="h-5 bg-[#B3A369]/10 rounded-lg w-3/4 shimmer"></div>
                <div className="h-4 bg-[#B3A369]/5 rounded-lg w-1/2 shimmer"></div>
                <div className="flex gap-2 mt-2">
                    <div className="h-5 bg-[#B3A369]/5 rounded-md w-20 shimmer"></div>
                    <div className="h-5 bg-[#B3A369]/5 rounded-md w-20 shimmer"></div>
                </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#B3A369]/10 self-center shimmer"></div>
        </div>
    </div>
);


export default function EventsDashBoard({
    setShowEventsDashboard,
    onEventClick
}: {
    setShowEventsDashboard: (value: boolean) => void;
    onEventClick?: (location: { lat: number; lng: number }) => void;
}) {
    const [closing, setClosing] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTags, setActiveTags] = useState<string[]>(['All']);
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(false);
    const [expandedEventId, setExpandedEventId] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoadingPage, setIsLoadingPage] = useState(false);
    const itemsPerPage = 15;
    const [width, setWidth] = useState(420);
    const isResizing = useRef(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing.current) return;
            const newWidth = Math.min(Math.max(400, e.clientX - 48), window.innerWidth * 0.9);
            setWidth(newWidth);
        };

        const handleMouseUp = () => {
            isResizing.current = false;
            document.body.style.cursor = 'default';
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    const tags = ['All', 'Academic', 'Social', 'Creative', 'Sports', 'Cultural'];

    const handleClose = () => {
        setClosing(true);
        setTimeout(() => {
            setShowEventsDashboard(false);
        }, 500);
    };

    const normalizeCategories = (categories: string | string[] | null | undefined): string[] => {
        if (!categories) return [];
        if (Array.isArray(categories)) return categories;
        return [categories];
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
            setCurrentPage(1); // Reset to page 1 on search
        }, 300);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    useEffect(() => {
        fetchEvents('');
    }, []);

    const handleTagClick = (tag: string) => {
        setCurrentPage(1); // Reset to page 1 on tag change
        if (tag === 'All') {
            setActiveTags(['All']);
            return;
        }

        setActiveTags(prev => {
            const newTags = prev.filter(t => t !== 'All');

            if (newTags.includes(tag)) {
                const filtered = newTags.filter(t => t !== tag);
                return filtered.length === 0 ? ['All'] : filtered;
            } else {
                return [...newTags, tag];
            }
        });
    };

    const handlePageChange = async (page: number) => {
        setIsLoadingPage(true);
        if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });

        await new Promise(resolve => setTimeout(resolve, 600));
        setCurrentPage(page);
        setIsLoadingPage(false);
    };

    const filteredEvents = events.filter(event => {
        if (activeTags.includes('All')) return true;
        const categories = normalizeCategories(event.event_category);
        return activeTags.every(tag => categories.includes(tag));
    });

    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const visibleEvents = filteredEvents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div
            style={{ width: `${width}px` }}
            className={`absolute top-[52%] left-12 -translate-y-1/2 
       h-[650px] z-50 
      bg-[#003057]/90 backdrop-blur-xl border border-[#B3A369]/20 
      shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] rounded-2xl
      flex flex-col overflow-hidden transition-[width] duration-75
      ${closing ? 'animate-slide-left-fade' : 'animate-slide-right-fade'}`}>

            {/* Resize Handle */}
            <div
                className="absolute right-0 top-0 w-1.5 h-full cursor-ew-resize hover:bg-[#B3A369]/30 transition-colors z-30"
                onMouseDown={(e) => {
                    e.preventDefault();
                    isResizing.current = true;
                    document.body.style.cursor = 'ew-resize';
                }}
            />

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
                        {filteredEvents.length} Active Swarms
                    </span>
                </div>

                <div className="relative group mb-4">
                    <input
                        type='text'
                        placeholder='Find your Swarm...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-5 py-3.5 pr-12 rounded-xl bg-[#001e38]/60 border border-[#B3A369]/20 
            text-[#B3A369] placeholder-[#B3A369]/30 outline-none
            focus:border-[#B3A369]/60 focus:bg-[#001e38]/80 focus:shadow-[0_0_20px_rgba(179,163,105,0.15)]
            transition-all duration-300 backdrop-blur-sm italic"
                    />
                    <div className='absolute right-4 top-1/2 -translate-y-1/2 text-[#B3A369]/50 group-focus-within:text-[#B3A369] transition-colors'>
                        <FaSearch className='text-lg' />
                    </div>
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-linear-fade">
                    {tags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => handleTagClick(tag)}
                            className={`
                px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300
                ${activeTags.includes(tag)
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

            <div
                ref={scrollRef}
                className='flex-1 px-4 pb-4 overflow-y-auto no-scrollbar mask-scroll-fade'>
                <div className="flex gap-4 items-start w-full">
                    {loading ? (
                        <div className="flex gap-4 w-full">
                            {Array.from({ length: width > 600 ? Math.max(1, Math.floor((width - 32) / 300)) : 1 }).map((_, colIdx) => (
                                <div key={colIdx} className="flex flex-col gap-4 flex-1">
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i} className="animate-pulse" style={{ animationDelay: `${i * 150}ms` }}>
                                            <EventSkeleton />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            {Array.from({ length: width > 600 ? Math.max(1, Math.floor((width - 32) / 300)) : 1 }).map((_, colIdx, arr) => (
                                <div key={colIdx} className="flex flex-col gap-4 flex-1 min-w-0">
                                    {isLoadingPage ? (
                                        <div className="flex flex-col gap-4 w-full">
                                            {Array.from({ length: 4 }).map((_, i) => (
                                                <div key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                                                    <EventSkeleton />
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <>
                                            {visibleEvents
                                                .filter((_, idx) => idx % arr.length === colIdx)
                                                .map((event, i) => (
                                                    <div
                                                        key={event.id}
                                                        className={`transition-all duration-500 ease-out group/card animate-content-fade-in ${expandedEventId === event.id ? 'translate-x-1' : ''}`}
                                                        style={{ animationDelay: `${i * 50}ms` }}
                                                    >
                                                        <div
                                                            onClick={() => {
                                                                setExpandedEventId(expandedEventId === event.id ? null : event.id);
                                                                if (event.lat && event.lng && onEventClick) {
                                                                    onEventClick({ lat: parseFloat(event.lat), lng: parseFloat(event.lng) });
                                                                }
                                                            }}
                                                            className={` relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 border 
                                                ${expandedEventId === event.id
                                                                    ? 'bg-[#B3A369]/10 border-[#B3A369]/40 shadow-[0_8px_30px_rgba(179,163,105,0.15)]'
                                                                    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-[#B3A369]/30 hover:shadow-lg hover:-translate-y-0.5'}`}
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

                                                                        <div className="flex items-center gap-2 text-xs flex-wrap">
                                                                            {normalizeCategories(event.event_category).length > 0 ? (
                                                                                normalizeCategories(event.event_category).map((cat, idx) => (
                                                                                    <span key={idx} className="flex items-center gap-1.5 text-[#B3A369]/80 bg-[#B3A369]/10 px-2 py-0.5 rounded-md">
                                                                                        <FaFilter className="text-[9px]" /> {cat}
                                                                                    </span>
                                                                                ))
                                                                            ) : (
                                                                                <span className="flex items-center gap-1.5 text-[#B3A369]/80 bg-[#B3A369]/10 px-2 py-0.5 rounded-md">
                                                                                    <FaFilter className="text-[9px]" /> General
                                                                                </span>
                                                                            )}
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

                                                                        <button
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();

                                                                                const calendarEvent = {
                                                                                    title: event.event_name,
                                                                                    description: event.desc || '',
                                                                                    start: event.startDateTime,
                                                                                    end: event.endDateTime,
                                                                                    location: event.event_location || '',
                                                                                };
                                                                                window.open(google(calendarEvent), '_blank');
                                                                            }}
                                                                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg 
                                                                          bg-[#B3A369]/10 border border-[#B3A369]/30 text-[#B3A369] font-bold text-sm
                                                                         hover:bg-[#B3A369] hover:text-[#003057] hover:shadow-[0_0_20px_rgba(179,163,105,0.4)]
                                                                          active:scale-95 transition-all duration-200 cursor-pointer">
                                                                            <FaCalendarAlt /> Add to Calendar
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                        </>
                                    )}
                                </div>
                            ))}
                            {filteredEvents.length === 0 && (
                                <div className='w-full flex flex-col items-center justify-center h-40 text-[#B3A369]/50'>
                                    <p className="font-serif italic text-lg">No Swarms Found.</p>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {!isLoadingPage && totalPages > 1 && (
                    <div className="flex flex-wrap justify-center items-center gap-2 mt-8 mb-6 px-4">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1 || isLoadingPage}
                            className="px-4 py-2 rounded-lg bg-[#B3A369]/10 border border-[#B3A369]/30 text-[#B3A369] text-sm font-bold
                                     hover:bg-[#B3A369] hover:text-[#003057] disabled:opacity-30 disabled:hover:bg-[#B3A369]/10 
                                     disabled:hover:text-[#B3A369] transition-all duration-300 cursor-pointer"
                        >
                            Prev
                        </button>

                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }).map((_, i) => {
                                const pageNum = i + 1;
                                if (
                                    pageNum === 1 ||
                                    pageNum === totalPages ||
                                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                                ) {
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => handlePageChange(pageNum)}
                                            disabled={isLoadingPage}
                                            className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 cursor-pointer
                                                ${currentPage === pageNum
                                                    ? 'bg-[#B3A369] text-[#003057] shadow-[0_0_15px_rgba(179,163,105,0.4)]'
                                                    : 'bg-[#B3A369]/10 text-[#B3A369] hover:bg-[#B3A369]/20 border border-[#B3A369]/20'
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                } else if (
                                    (pageNum === currentPage - 2 && pageNum > 1) ||
                                    (pageNum === currentPage + 2 && pageNum < totalPages)
                                ) {
                                    return <span key={pageNum} className="text-[#B3A369]/40 px-1">...</span>;
                                }
                                return null;
                            })}
                        </div>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages || isLoadingPage}
                            className="px-4 py-2 rounded-lg bg-[#B3A369]/10 border border-[#B3A369]/30 text-[#B3A369] text-sm font-bold
                                     hover:bg-[#B3A369] hover:text-[#003057] disabled:opacity-30 disabled:hover:bg-[#B3A369]/10 
                                     disabled:hover:text-[#B3A369] transition-all duration-300 cursor-pointer"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}