export default function GridPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
      <div className="absolute left-[10%] top-[20%] h-2 w-2 rounded-sm bg-cyan-500/30" />
      <div className="absolute left-[25%] top-[60%] h-3 w-3 rounded-sm bg-cyan-500/20" />
      <div className="absolute left-[85%] top-[15%] h-2 w-2 rounded-sm bg-black/10" />
      <div className="absolute left-[70%] top-[80%] h-4 w-4 rounded-sm bg-cyan-500/15" />
      <div className="absolute left-[40%] top-[10%] h-2 w-2 rounded-sm bg-black/5" />
    </div>
  )
}
