interface TopAppBarProps {
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
  showLiveIndicator?: boolean;
  rightAction?: React.ReactNode;
}

export function TopAppBar({ showBack, onBack, title = "KINETIC", showLiveIndicator, rightAction }: TopAppBarProps) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl flex justify-between items-center px-6 h-16">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="text-zinc-400 hover:text-[#D4FF00] transition-colors active:scale-95">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        )}
        {!showBack && (
          <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 border-primary-container">
            <img
              className="w-full h-full object-cover"
              alt="User portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp9asc1xv62_bIEgbusjNtYT2fxkayB7-iqDlecnq7-xe550y8-77M13JiVmiyrR5dUfKBs8a90owXMoshWHxiVKVdgXA0m7xSAU1dMpOs1Ev1pvNWwgPTtIWkL6t1hWp5NquGnl72Oi7vL6ltauf1IVB2uZHU5HpECq2gra1ehLDxC4v0OfNcb0K67Lw_mq3weVSuvqXtXCIgnlRTPHE_RroaOkulpr62wISESb7UqA80_JgPdUqnHkgjnKr67OqvHW0vdbDayRc"
            />
          </div>
        )}
        <span className="text-2xl font-bold tracking-tighter text-[#D4FF00] font-headline uppercase">
          {title}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {showLiveIndicator && (
          <div className="flex items-center gap-1 px-3 py-1 bg-secondary/10 rounded-full">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="text-[10px] font-label text-secondary font-bold tracking-widest">LIVE</span>
          </div>
        )}

        {rightAction ? (
          rightAction
        ) : (
          <button className="text-zinc-400 hover:text-[#D4FF00] transition-colors active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        )}
      </div>
    </header>
  );
}
