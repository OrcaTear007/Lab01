import  { Game } from "./data/Place";
import HomePage from "./components/Home";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4 text-center">ท็อป 5 เกมที่มียอดดาวโหรดมากสุดบนมือถือ ปี  2025👏</h1>
      <h2 className="text-3xl font-bold mb-4 text-center">เกมที่มียอดดาวโหรดมากสุดบนมือถือ</h2>

    <div className="min-h-screen py-10 px-10 mx-auto">
      <div className="grid lg:grid-cols-5">
        
    
    {Game.map(Game => {
      return (
        <HomePage Game={Game} />
      );
    })}
        </div>
      </div>
    </div>
  );
}

