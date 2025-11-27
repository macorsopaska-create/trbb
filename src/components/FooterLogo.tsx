export const FooterLogo = () => {
  return (
    <div className="flex items-center gap-2">
      {/* Logo Icon */}
      <div className="w-8 h-8 bg-[hsl(45,100%,51%)] rounded-lg flex items-center justify-center border-2 border-[hsl(45,100%,51%)]">
        <span className="text-[hsl(220,70%,15%)] font-bold text-xs">NRA</span>
      </div>

      {/* Text with yellow stroke effect */}
      <div className="flex flex-col">
        <span className="font-bold text-[hsl(45,100%,51%)] whitespace-nowrap text-sm" style={{
          textShadow: `
            -2px -2px 0 hsl(220,70%,15%),
            2px -2px 0 hsl(220,70%,15%),
            -2px 2px 0 hsl(220,70%,15%),
            2px 2px 0 hsl(220,70%,15%),
            -3px 0 0 hsl(220,70%,15%),
            3px 0 0 hsl(220,70%,15%),
            0 -3px 0 hsl(220,70%,15%),
            0 3px 0 hsl(220,70%,15%),
            -1px 0 0 hsl(220,70%,15%),
            1px 0 0 hsl(220,70%,15%),
            0 -1px 0 hsl(220,70%,15%),
            0 1px 0 hsl(220,70%,15%)
          `
        }}>
          National Recovery
        </span>
        <span className="font-bold text-[hsl(45,100%,51%)] whitespace-nowrap text-sm" style={{
          textShadow: `
            -1px -1px 0 hsl(220,70%,15%),
            1px -1px 0 hsl(220,70%,15%),
            -1px 1px 0 hsl(220,70%,15%),
            1px 1px 0 hsl(220,70%,15%),
            -2px 0 0 hsl(220,70%,15%),
            2px 0 0 hsl(220,70%,15%),
            0 -2px 0 hsl(220,70%,15%),
            0 2px 0 hsl(220,70%,15%)
          `
        }}>
          Advocates
        </span>
      </div>
    </div>
  );
};
