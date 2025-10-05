import './index.css'
import { useState } from "react";

function HoverBar() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative flex items-center justify-end
        bg-[#003057] rounded-full
        transition-all duration-500 ease-in-out
        ${hovered ? 'w-64 h-10 px-5' : 'w-16 h-6 px-2'}
      `}
    >
      <div className={`absolute right-2 transition-opacity duration-200 
        ${hovered ? 'opacity-0' : 'opacity-100'}`
        }>
        <div className='absolute w-3 h-3 bg-[#B3A369] rounded-full animate-slow-ping opacity-75'></div>
        <div className='w-3 h-3 bg-[#B3A369] rounded-full relative z-10 shadow-lg shadow-[#B3A369]/50'></div>
      </div>

      <div className={`
        flex gap-6 w-full justify-center font-mono
        transition-all
        ${hovered ? 'opacity-300 translate-y-0 duration-500 delay-150' : 'opacity-0 translate-y-2 pointer-events-none duration-200 delay-100'}
      `}>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap">Clubs</button>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap">Events</button>
        <button className="text-[#B3A369] hover:text-white transition-colors text-sm whitespace-nowrap">About</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="pt-3 flex justify-center">
      <HoverBar />
    </div>
  );
}

export default App;