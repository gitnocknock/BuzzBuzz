import { useState } from "react";

export default function HoverBar({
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
                    className="group relative px-3 py-1 text-base font-medium transition-colors"
                    onClick={() => setShowClubsDashboard(true)}
                >
                    <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">Clubs</span>
                    <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
                </button>

                <div className="w-px h-4 bg-[#B3A369]/20"></div>

                <button
                    className="group relative px-3 py-1 text-base font-medium transition-colors"
                    onClick={() => setShowEventsDashboard(true)}
                >
                    <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">Events</span>
                    <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
                </button>

                <div className="w-px h-4 bg-[#B3A369]/20"></div>

                <button
                    className="group relative px-3 py-1 text-base font-medium transition-colors"
                    onClick={() => setShowAbout(!showAbout)}
                >
                    <span className="relative z-10 text-[#B3A369] group-hover:text-white transition-colors duration-300">About</span>
                    <span className="absolute inset-0 bg-[#B3A369]/10 scale-0 rounded-lg group-hover:scale-100 transition-transform duration-300"></span>
                </button>
            </div>
        </div>
    );
}