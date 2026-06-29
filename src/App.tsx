import { useState } from "react";
import Storefront from "./components/Storefront";
import Dashboard from "./components/Dashboard";
import AIAgent from "./components/AIAgent";
import { Button } from "./components/ui/button";
import { ShoppingCart, LayoutDashboard } from 'lucide-react';

function App() {
  const [view, setView] = useState('storefront'); // 'storefront' or 'dashboard'

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="bg-primary text-primary-foreground px-4 py-3 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">VendorCopilot</h1>
          <nav>
            {view === 'storefront' ? (
              <Button variant="secondary" size="sm" onClick={() => setView('dashboard')}>
                <LayoutDashboard className="mr-2 h-4 w-4" /> Vendor Dashboard
              </Button>
            ) : (
              <Button variant="secondary" size="sm" onClick={() => setView('storefront')}>
                <ShoppingCart className="mr-2 h-4 w-4" /> Storefront
              </Button>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-3 py-4 sm:px-4 md:px-6 md:py-6">
        {view === 'storefront' && <Storefront setView={setView}/>}
        {view === 'dashboard' && <Dashboard />}
      </main>

      <AIAgent />

      <footer className="bg-muted text-muted-foreground py-4 mt-8">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} VendorCopilot. Built for Nigerian MSMEs.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
