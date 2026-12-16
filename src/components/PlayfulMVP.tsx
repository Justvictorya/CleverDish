export function PlayfulMVP() {
  return (
    <main className="min-h-screen bg-[#FFF9F3] text-stone-800 flex flex-col items-center px-5 py-10">
      <header className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 rounded-2xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
          <img src="/cleverdish-logo-white-bg.png" alt="CleverDish" className="w-full h-full object-cover" />
        </div>
        <span className="text-2xl font-extrabold tracking-tight text-[#7A1C2C]">CleverDish</span>
      </header>
      <p className="text-sm font-semibold text-stone-500">Pick a goal to get a meal idea.</p>
    </main>
  );
}
