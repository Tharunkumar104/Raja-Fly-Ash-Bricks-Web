import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut } from "lucide-react";

const Header = () => {
  const { logout } = useAuth();

  return (
    <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-muted rounded flex items-center justify-center border border-border overflow-hidden">
          <img
            src="/logo.png"
            alt="Company Logo"
            className="w-8 h-8 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              (e.target as HTMLImageElement).parentElement!.innerHTML =
                '<span style="font-size:8px;color:hsl(210,6%,45%)">LOGO</span>';
            }}
          />
        </div>
      </div>

      <h1 className="text-sm md:text-base font-semibold text-foreground text-center flex-1 px-2">
        Raja Fly Ash Bricks – Production Monitoring Dashboard
      </h1>

      <button
        onClick={logout}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground border border-border rounded-md hover:bg-muted transition-colors"
      >
        <LogOut size={16} />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </header>
  );
};

export default Header;
