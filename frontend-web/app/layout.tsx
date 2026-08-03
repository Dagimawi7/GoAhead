import type { Metadata } from "next";
import "./globals.css";


// Defining metadata for the website.
export const metadata: Metadata = {

  // browser tab title.
  title: "GoAhead Dashboard",

  // website description.
  description: "AI Commute Assistant Web Dashboard",
};


// setting up for our main layouts
export default function RootLayout({

  // children represents the page content that gets inserted here.
  children,

// TypeScript type definition.
// children must be a valid React element.
}: Readonly<{
  children: React.ReactNode;
}>) {


  
  return (

    <html lang="en">


      <body className="antialiased flex flex-col min-h-screen">


        {/* Top Navigation Bar */}
        <nav className="bg-slate-900 border-b border-slate-800 p-4">


          <div className="max-w-5xl mx-auto flex justify-between items-center">


            <div className="text-2xl font-bold text-sky-400 tracking-tight">
              GoAhead ⚡️
            </div>


            <div className="flex gap-6 text-sm font-medium text-slate-300">


              {/* Link to dashboard page. */}
              <a href="#" className="hover:text-white transition-colors">
                Dashboard
              </a>


              {/* Link to history page. */}
              <a href="#" className="hover:text-white transition-colors">
                History
              </a>


              {/* Link to settings page. */}
              <a href="#" className="hover:text-white transition-colors">
                Settings
              </a>


            </div>


          </div>


        </nav>



        {/* Main Page Content */}
        {/* Where each page gets displayed */}
        <main 
          className="flex-1 max-w-5xl mx-auto w-full p-6"
        >

          {children}


        </main>


      </body>


    </html>
  );
}