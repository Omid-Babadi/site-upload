"use client";

import { useState, useRef, useEffect, useCallback, useTransition } from "react";
import { ThinkingAnimation } from "@/app/(home)/_components/analyze-animation";
import { AnimatedText } from "@/app/(home)/_components/animated-text";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Mode = "انالیز" | "think" | "connect" | "intense" | "deep" | "transfer";

const MODE_DISPLAY: Record<Mode, string> = {
  analyze: "انالیز",
  think: "Think",
  connect: "Connect",
} as const;

const MODE_AUDIO_SRC = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/animation-menu-SBSEhsCLzhfXdw8sBI16r613N8tkGr.mp3";
const TAB_SELECT_AUDIO_SRC = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/select-forms-Y6f2sUOHatrkKO1eoSZpRtMTCUUzTD.mp3";

function useAudio(src: string) {
  const ref = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = ref.current;
    if (audio) {
      audio.volume = 0.5;
      audio.src = src;
      audio.preload = "auto";
    }
  }, [src]);

  const play = useCallback(() => {
    const audio = ref.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((error) => {
        console.warn("Audio play failed:", error);
      });
    }
  }, []);

  return { ref, play };
}

// Square pattern background component
function SquarePatternBackground() {
  return (
    <div className="absolute inset-0 bg-black overflow-hidden">
      {/* Square grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center',
        }} />
      </div>
      
      {/* Additional decorative squares with subtle animation */}
  
    </div>
  );
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("analyze");
  const [isPending, startTransition] = useTransition();
  const { ref: modeAudioRef, play: playModeAudio } = useAudio(MODE_AUDIO_SRC);
  const { play: playTabSelectAudio } = useAudio(TAB_SELECT_AUDIO_SRC);

  const handleTabChange = useCallback(
    (value: string) => {
      if (value === mode) return;
      playTabSelectAudio();
      startTransition(() => {
        setMode(value as Mode);
      });
    },
    [mode, playTabSelectAudio, startTransition]
  );

  useEffect(() => {
    playModeAudio();
  }, [mode, playModeAudio]);

  const modeName = MODE_DISPLAY[mode];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Square pattern background */}
      <SquarePatternBackground />
      
      {/* Background animation layer */}
      <div className="absolute inset-0 z-0">
        <ThinkingAnimation mode={mode} />
      </div>

      {/* Mode audio */}
      <audio ref={modeAudioRef} />

      {/* Centered animated title */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-xl [text-shadow:0_0_20px_rgba(255,255,255,0.5)]"
          aria-live="polite"
          aria-label={`Current mode: ${modeName}`}
        >
          <AnimatedText key={mode} text={modeName} delay={0} />
        </h1>
      </div>

      {/* Tab navigation */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20">
        <Tabs value={mode} onValueChange={handleTabChange} className="w-auto">
          <TabsList className="backdrop-blur-xl border-white/10 bg-black/50 border opacity-80 rounded-full p-1 shadow-2xl shadow-black/20 transition-all duration-300 hover:opacity-100">
            {Object.entries(MODE_DISPLAY).map(([value, label]) => (
              <TabsTrigger
                key={value}
                value={value as Mode}
                className="text-white data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-md data-[state=active]:shadow-white/20 rounded-full px-4 py-2 transition-all duration-200 hover:scale-105 hover:bg-white/10"
                disabled={isPending}
                aria-label={`Switch to ${label} mode`}
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Pending state overlay for smooth transitions */}
      {isPending && (
        <div className="absolute inset-0 z-15 backdrop-blur-sm bg-black/40 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}