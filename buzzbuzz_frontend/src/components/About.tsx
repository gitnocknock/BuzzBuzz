import { useState } from "react";

export default function About({ setShowAbout }: { setShowAbout: (value: boolean) => void }) {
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
