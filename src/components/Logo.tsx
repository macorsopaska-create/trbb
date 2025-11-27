export default function Logo() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Logo Image */}
      <img 
        src="https://i.imgur.com/trVRpcr.png" 
        alt="National Recovery Advocates Logo" 
        className="h-8 sm:h-10 md:h-12 w-auto"
      />
      
      {/* Text - Always visible */}
      <div className="flex flex-col">
        <span className="font-bold text-[hsl(220,70%,15%)] whitespace-nowrap text-xs sm:text-sm">
          National Recovery
        </span>
        <span className="font-bold text-[hsl(45,100%,51%)] whitespace-nowrap text-xs sm:text-sm">
          Advocates
        </span>
      </div>
    </div>
  );
}
