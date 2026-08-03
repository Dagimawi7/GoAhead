// DashboardPage component.
// where users see when they visit the dashboard route.

export default async function DashboardPage() {
  
  // 1. Fetch trips from our FastAPI backend
  // We use cache: 'no-store' so it always fetches fresh data when you refresh the page
  let trips = [];
  try {
    const res = await fetch("http://127.0.0.1:8000/trips", { cache: 'no-store' });
    const data = await res.json();
    if (data.trips) {
      trips = data.trips;
    }
  } catch (error) {
    console.error("Could not fetch trips. Is the backend running?", error);
  }

  // 2. Get the most recent trip
  const nextTrip = trips.length > 0 ? trips[0] : null;

  return (
    // Main container for the entire dashboard page.
    <div className="space-y-6">

      {/* ── Page Header ── */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Good evening, Guest
          </h1>
          <p className="text-slate-400 mt-1">
            Here's your commute overview for tomorrow.
          </p>
        </div>
        <button className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition-colors">
          + New Route
        </button>
      </div>

      {/* ── Main Stats Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ── Next Trip Card (Dynamic) ── */}
        {nextTrip ? (
          <div className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-sm font-bold text-sky-400 tracking-wider uppercase mb-1">
                  Next Trip
                </h2>
                <p className="text-2xl font-semibold">
                  📍 {nextTrip.destination}
                </p>
              </div>
              <div className="bg-amber-950 border border-amber-600/50 text-amber-500 text-xs font-bold px-3 py-1 rounded-full">
                Moderate Traffic
              </div>
            </div>

            <div className="flex gap-12 border-t border-slate-700 pt-6">
              <div>
                <p className="text-sm text-slate-400 mb-1">Arrive by</p>
                <p className="text-3xl font-bold">{nextTrip.arrival_time}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Recommended Leave</p>
                <p className="text-3xl font-bold text-emerald-400">{nextTrip.leave_time}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg flex items-center justify-center min-h-[200px]">
             <p className="text-slate-400">No trips planned yet. Use the mobile app to create one!</p>
          </div>
        )}

        {/* ── Weekly Stats Card (Still static for now) ── */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
          <h2 className="text-sm font-bold text-sky-400 tracking-wider uppercase mb-6">
            Weekly Time Saved
          </h2>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-5xl font-black text-white">2.5</span>
            <span className="text-slate-400 font-medium mb-1">hours</span>
          </div>
          <p className="text-sm text-emerald-400 font-medium">
            ↑ 12% better than last week
          </p>
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Mon</span>
              <span className="font-medium text-emerald-400">-15 min</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Tue</span>
              <span className="font-medium text-emerald-400">-22 min</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Wed</span>
              <span className="font-medium text-emerald-400">-18 min</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
