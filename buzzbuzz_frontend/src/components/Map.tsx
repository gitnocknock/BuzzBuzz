import { useRef, useState, useEffect } from "react";
import mapboxgl from 'mapbox-gl';
import type { Event } from '../types';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function Map() {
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

                const popupNode = document.createElement('div');
                popupNode.className = "bg-[#003057] text-[#B3A369] p-4 pr-7 rounded-lg border border-[#B3A369] shadow-2xl min-w-[220px] max-w-[280px] animate-slide-up-fade";

                const h3 = document.createElement('h3');
                h3.className = "font-bold text-lg mb-1 leading-tight break-words";
                h3.textContent = event.event_name;
                popupNode.appendChild(h3);

                const p = document.createElement('p');
                p.className = "text-[10px] text-[#B3A369]/60 font-mono mb-2 uppercase tracking-wider";
                p.textContent = `${event.start_date || 'Date TBD'} • ${event.time_start || 'Time TBD'}`;
                popupNode.appendChild(p);

                const footer = document.createElement('div');
                footer.className = "flex items-start gap-2 pt-2 border-t border-[#B3A369]/20";

                const dot = document.createElement('span');
                dot.className = "w-1.5 h-1.5 bg-[#B3A369] rounded-full mt-1.5 flex-shrink-0";
                footer.appendChild(dot);

                const clubName = document.createElement('h2');
                clubName.className = "text-xs font-semibold text-white leading-normal break-words";
                clubName.textContent = event.club_name || '';
                footer.appendChild(clubName);

                popupNode.appendChild(footer);

                new mapboxgl.Marker(el)
                    .setLngLat([parseFloat(event.lng), parseFloat(event.lat)])
                    .setPopup(
                        new mapboxgl.Popup({ offset: 25, closeButton: true, className: 'custom-popup' })
                            .setDOMContent(popupNode)
                    )
                    .addTo(map.current);
            }
        });
    }, [events]);

    return (
        <div id='map-container' ref={mapContainer} className="w-full h-full"></div>
    );
}