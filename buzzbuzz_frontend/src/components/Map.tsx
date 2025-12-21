import { useRef, useState, useEffect } from "react";
import mapboxgl from 'mapbox-gl';
import type { Event } from '../types';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const GT_BOUNDS: [[number, number], [number, number]] = [
    [-84.40462043851068, 33.77061294480872],
    [-84.3841625795743, 33.78113528777686],
];

const isWithinGTBounds = (lat: number, lng: number) => {
    const [sw, ne] = GT_BOUNDS;
    return lng >= sw[0] && lng <= ne[0] && lat >= sw[1] && lat <= ne[1];
};

export default function Map({ selectedLocation }: { selectedLocation: { lat: number; lng: number } | null }) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const markers = useRef<mapboxgl.Marker[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const apiUrl = import.meta.env.VITE_API_URL;
    const style = import.meta.env.STYLE_KEY;

    useEffect(() => {
        if (!map.current || !selectedLocation) return;

        if (!isWithinGTBounds(selectedLocation.lat, selectedLocation.lng)) {
            console.warn("Selected location is out of GT bounds, ignoring flyTo.");
            return;
        }

        map.current.flyTo({
            center: [selectedLocation.lng, selectedLocation.lat],
            zoom: 17,
            essential: true,
            duration: 2000
        });
    }, [selectedLocation]);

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
            maxBounds: GT_BOUNDS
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

        // Cleanup existing markers
        markers.current.forEach(marker => marker.remove());
        markers.current = [];

        events.forEach(event => {
            if (event.lat && event.lng && map.current) {
                const el = document.createElement('div');
                el.className = 'group relative cursor-pointer';

                {/* This is the yellow jacket SVG */ }
                el.innerHTML = `
          <div class="relative flex items-center justify-center w-12 h-12 transition-transform duration-300 hover:scale-110 hover:-translate-y-2">
            <div class="absolute inset-0 bg-[#B3A369] rounded-full opacity-0 group-hover:animate-ping"></div>
            
            <div class="absolute inset-0 border-2 border-[#B3A369] rounded-full bg-[#003057] shadow-lg"></div>
            
            <div class="absolute inset-1 rounded-full overflow-hidden bg-[#003057] flex items-center justify-center p-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                fill="#B3A369"
                viewBox="0 0 512 512" >
                <path d="M235.75 42.28c-.68.006-1.353.01-2.03.032-3.1.11-6.195.404-9.25.907-20.682 3.4-40.108 14.714-55.376 30.28-18.356-6.394-37.205-10.75-56.656-12.563a78 78 0 0 0-6.844-.343 76 76 0 0 0-2.25.03c-20.82.524-38.94 9.602-52.53 23.063-15.533 15.385-25.624 36.27-29.658 57.907-4.033 21.638-2.052 44.237 8.125 62.906 10.178 18.67 29.117 32.835 55.532 36.094 36.828 4.544 70.415 5.794 103.72 4.594l.437.406.374-.438c27.815-1.036 55.45-3.77 84.625-7.78-.814 7.602.168 14.882 3.155 21.31 23.12 15.608 47.78 19.41 76.72 11.22a98.5 98.5 0 0 0 10.75-6.687c10.992-7.885 19.667-17.44 25.592-27.47-10.102-20.476-13.347-41.67-9.656-62.53-6.924-3.75-15.252-5.577-24.28-5.47-.715.008-1.433.06-2.156.094-16.59-32.33-35.69-63.26-60.063-95.563-15.846-21-37.24-30.144-58.28-30zm2.188 18.532c14.892.16 28.934 6.522 41.156 22.72 22.482 29.797 40.225 58.18 55.75 87.812a88 88 0 0 0-8.313 3.062c-44.5-38.158-89.732-72.463-138.124-93.344 11.76-10.097 25.604-17.187 39.094-19.406 3.515-.578 7-.88 10.438-.843zm165 17.563-6.625 17.47c30.865 11.68 52.434 36.81 64.5 67.25-27.754-32.927-66.408-55.983-109.563-56.19l-.094 18.72c27.147.13 52.99 11.29 74.688 29.125-10.274 5.33-19.327 12.764-27.094 22.438-3.192 18.115.078 35.896 10.406 54.562 21.263 21.66 46.337 33.562 76.25 33.094 6.106-18.483 7.41-34.1 5.344-47.656-2.258-58.64-30.98-117.305-87.813-138.813zm-291.782 1.188c69.776 6.655 133.8 50.255 197.97 104.593-.27.19-.545.37-.813.563a99 99 0 0 0-3.657 2.78l-191.03-67.22-2.47-40.718zM92.5 80.656l5.563 91.156-59.094-23.343c.17-1.15.348-2.292.56-3.44 3.39-18.177 12.1-35.84 24.44-48.06 8.12-8.044 17.597-13.812 28.53-16.314zm22.375 59.844 109.656 38.594-43.624 47.656c-8.55.216-17.118.268-25.78.125l-37.657-43.938zm-76.72 27.75 63.657 25.125 27.907 32.563c-13.784-.8-27.915-2.095-42.595-3.907-21.254-2.62-33.857-12.56-41.438-26.468-4.322-7.93-6.81-17.322-7.53-27.312zm397.5 4.813c.374-.02.75 0 1.126 0 12.082 0 21.876 9.794 21.876 21.875 0 12.082-9.794 21.875-21.875 21.875s-21.874-9.795-21.874-21.875c0-11.703 9.193-21.29 20.75-21.875zM242.782 185.53l47.032 16.532c-4.065 5.014-7.425 10.27-10 15.594-25.21 3.637-48.96 6.376-72.468 7.906l36.094-39.437-.657-.594zm19 85.157c-22.023 3.702-40.202 14.834-53.28 30.063 13.942 16.114 30.9 26.48 51.47 31.78 24.453 6.303 54.333 5.188 89.624-3.905-1.118-13.518-6.158-25.815-20.72-36.125-24.175.564-46.892-6.817-67.093-21.813zM197.595 316.5c-9.088 16.403-13.382 35.462-11.844 54.5 31.95 24.294 61.132 35.617 87.625 35.156 25.832-.45 50.003-11.76 73.594-35.875.625-7.607 1.596-15.078 2.25-22.342-35.35 8.516-66.727 9.7-93.94 2.687-22.447-5.785-41.876-17.308-57.686-34.125zm149.562 78.97c-22.667 18.85-47.38 28.92-73.47 29.374-26.433.46-53.628-8.724-81.498-26.53 10.815 26.82 35.084 50.75 75.968 63.31 22.05 3.672 40.392 3.026 54.906-1.437 16.862-5.183 28.98-15.113 37.688-31.312-8.31-10.982-12.13-22.215-13.594-33.406zm150.406 12.655c-21.934 13.607-78.608 25.768-99.343 15.594-4.52 19.162-15.06 21.715-23.47 18.28-8.854 14.47-21.072 25.37-35.97 32.156 30.077 21.514 136.794 17.434 158.783-66.03"></path>
              </svg>
            </div>
            
            <div class="absolute -bottom-1 w-3 h-3 bg-[#B3A369] rotate-45 transform origin-center border border-[#003057]"></div>
          </div>
        `;

                const popupNode = document.createElement('div');
                popupNode.className = "bg-[#003057] text-[#B3A369] p-5 pr-10 rounded-2xl border border-[#B3A369]/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md min-w-[280px] animate-slide-up-fade";

                // Header
                const header = document.createElement('div');
                header.className = "mb-4";

                const title = document.createElement('h3');
                title.className = "font-serif text-xl font-bold text-white mb-1.5 leading-tight";
                title.textContent = event.event_name;
                header.appendChild(title);

                const meta = document.createElement('div');
                meta.className = "flex items-center gap-2 text-[10px] text-[#B3A369]/80 font-bold uppercase tracking-[0.1em]";
                meta.innerHTML = `
                    <span class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        ${event.start_date || 'Date TBD'}
                    </span>
                    <span class="opacity-30">|</span>
                    <span class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        ${event.time_start || 'TBD'} - ${event.time_end || 'TBD'}
                    </span>
                `;
                header.appendChild(meta);

                popupNode.appendChild(header);

                // Body
                const clubInfo = document.createElement('div');
                clubInfo.className = "flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 mb-2";

                const clubIcon = document.createElement('div');
                clubIcon.className = "w-8 h-8 rounded-full bg-[#B3A369]/10 flex items-center justify-center text-[#B3A369] text-xs font-bold ring-1 ring-[#B3A369]/30";
                clubIcon.textContent = (event.club_name || 'GT')[0].toUpperCase();
                clubInfo.appendChild(clubIcon);

                const clubText = document.createElement('div');
                clubText.className = "flex-1 min-w-0";
                const cName = document.createElement('p');
                cName.className = "text-[#B3A369] text-xs font-bold truncate";
                cName.textContent = event.club_name || 'Organization';
                clubText.appendChild(cName);
                const role = document.createElement('p');
                role.className = "text-[#B3A369]/50 text-[10px]";
                role.textContent = "Hosting Hive";
                clubText.appendChild(role);
                clubInfo.appendChild(clubText);

                popupNode.appendChild(clubInfo);

                // Location info
                const locInfo = document.createElement('div');
                locInfo.className = "flex items-center gap-2 px-1 text-[10px] text-[#B3A369] italic";
                locInfo.innerHTML = `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span>${event.event_location || 'Campus Location'}</span>`;
                popupNode.appendChild(locInfo);

                const popup = new mapboxgl.Popup({
                    offset: 25,
                    closeButton: false,
                    className: 'custom-popup'
                })
                    .setDOMContent(popupNode);

                // Custom Close Button
                const closeBtn = document.createElement('button');
                closeBtn.className = "absolute right-3 top-3 w-7 h-7 flex items-center justify-center rounded-full bg-[#B3A369]/10 text-[#B3A369] hover:bg-[#B3A369] hover:text-[#003057] transition-all duration-300 z-50 group/close";
                closeBtn.innerHTML = '<svg class="w-3.5 h-3.5 transition-transform group-hover/close:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>';

                const closePopupWithAnimation = () => {
                    popupNode.classList.remove('animate-slide-up-fade');
                    popupNode.classList.add('animate-slide-down-fade');
                    setTimeout(() => {
                        popup.remove();
                    }, 400);
                };

                closeBtn.onclick = (e) => {
                    e.stopPropagation();
                    closePopupWithAnimation();
                };
                popupNode.appendChild(closeBtn);

                const markerInstance = new mapboxgl.Marker(el)
                    .setLngLat([parseFloat(event.lng), parseFloat(event.lat)])
                    .addTo(map.current);

                el.onclick = (e) => {
                    e.stopPropagation();
                    if (popup.isOpen()) {
                        closePopupWithAnimation();
                    } else {
                        popupNode.classList.remove('animate-slide-down-fade');
                        popupNode.classList.add('animate-slide-up-fade');
                        markerInstance.setPopup(popup).togglePopup();
                    }
                };

                markers.current.push(markerInstance);
            }
        });

        return () => {
            markers.current.forEach(marker => marker.remove());
            markers.current = [];
        };
    }, [events]);

    return (
        <div id='map-container' ref={mapContainer} className="w-full h-full"></div>
    );
}