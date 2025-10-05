import './index.css'

function NvBar() {
  return (
      <div className="flex justify-center gap-10 py-2 px-5 w-fit mx-auto rounded-full font-mono bg-[#003057]">
      <button className="text-[#B3A369] hover:text-white transition-colors">Clubs</button>
      <button className="text-[#B3A369] hover:text-white transition-colors">Events</button>
      <button className="text-[#B3A369] hover:text-white transition-colors">About</button>
    </div>
  );
}


function App() {
  return ( 
  <div className="pt-3">
    <NvBar />
    </div>

  );
  
}

export default App