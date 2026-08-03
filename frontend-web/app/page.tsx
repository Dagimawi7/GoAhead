// DashboardPage component.
// where users see when they visit the dashboard route.
export default function DashboardPage() {


  return (

    // Main container for the entire dashboard page.
    <div className="space-y-6">


      {/* ── Page Header ── */}
      {/* This section contains the title and the New Route button. */}

      <div className="flex justify-between items-end">

        <div>


          {/* Main dashboard heading. */}
          <h1 className="text-3xl font-bold tracking-tight">
            Good evening, Guest
          </h1>


          {/* Smaller description below the title. */}
          <p className="text-slate-400 mt-1">
            Here's your commute overview for tomorrow.
          </p>


        </div>


        {/* Button for creating a new commute route. */}
        <button className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition-colors">

          {/* Button text. */}
          + New Route
        </button>


      </div>



      {/* ── Main Stats Grid ── */}
      {/* Contains the commute card and weekly statistics card. */}


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">



        {/* Next Trip Card */}

        {/* Main commute card. */}
        <div className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">



          {/* Top section of commute card. */}
          {/* Contains trip name and traffic status. */}
          <div className="flex justify-between items-start mb-6">


            <div>


              {/* Small category label. */}
              <h2 className="text-sm font-bold text-sky-400 tracking-wider uppercase mb-1">
                Next Trip
              </h2>


              {/* Displays current commute route. */}
              <p className="text-2xl font-semibold">
                📍 Cambridge → Boston
              </p>


            </div>



            {/* Traffic status badge. */}
            <div className="bg-amber-950 border border-amber-600/50 text-amber-500 text-xs font-bold px-3 py-1 rounded-full">

              Moderate Traffic

            </div>


          </div>



          {/* Bottom section containing arrival and departure times. */}
          <div className="flex gap-12 border-t border-slate-700 pt-6">


            <div>


              {/* Label text. */}
              <p className="text-sm text-slate-400 mb-1">
                Arrive by
              </p>


              {/* Arrival time. */}
              <p className="text-3xl font-bold">
                8:30 AM
              </p>


            </div>



            <div>


              {/* Label for recommended departure time. */}
              <p className="text-sm text-slate-400 mb-1">
                Recommended Leave
              </p>


              {/* Highlighted recommended leaving time. */}
              <p className="text-3xl font-bold text-emerald-400">
                7:40 AM
              </p>


            </div>


          </div>


        </div>





        {/* Weekly Stats Card */}


        {/* Card showing weekly commute improvement. */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">


          {/* Card title. */}
          <h2 className="text-sm font-bold text-sky-400 tracking-wider uppercase mb-6">
            Weekly Time Saved
          </h2>



          {/* Displays large number and unit. */}
          <div className="flex items-end gap-2 mb-2">


            {/* Large saved time number. */}
            <span className="text-5xl font-black text-white">
              2.5
            </span>


            {/* Unit label. */}
            <span className="text-slate-400 font-medium mb-1">
              hours
            </span>


          </div>




          {/* Shows improvement compared to previous week. */}
          <p className="text-sm text-emerald-400 font-medium">
            ↑ 12% better than last week
          </p>




          {/* List of daily saved time. */}
          <div className="mt-6 space-y-2">



            {/* Monday row. */}
            <div className="flex justify-between text-sm">

              <span className="text-slate-400">
                Mon
              </span>

              <span className="font-medium text-emerald-400">
                -15 min
              </span>

            </div>



            {/* Tuesday row. */}
            <div className="flex justify-between text-sm">

              <span className="text-slate-400">
                Tue
              </span>

              <span className="font-medium text-emerald-400">
                -22 min
              </span>

            </div>




            {/* Wednesday row. */}
            <div className="flex justify-between text-sm">

              <span className="text-slate-400">
                Wed
              </span>

              <span className="font-medium text-emerald-400">
                -18 min
              </span>

            </div>



          </div>


        </div>


      </div>


    </div>

  );
}