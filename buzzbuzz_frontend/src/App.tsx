function NvBar() {
  return (
    <div className="flex justify-center gap-10 py-5 border border-red-600">
      <div className="border border-purple">Clubs </div>
      <div className="border border-green">Events </div>
      <div className="border border-yellow">About</div>
      </div>
  );
}

function App() {
  return <div><NvBar /></div>
  
}

export default App