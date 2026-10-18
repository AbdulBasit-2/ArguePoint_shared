import { useEffect, useRef } from 'react';
import { MicOff, VideoOff, TrendingUp } from 'lucide-react';

interface VideoFeedProps {
  name: string;
  isAi?: boolean;
  score: number;
  micOn?: boolean;
  cameraOn?: boolean;
  videoStream?: MediaStream | null;
  label?: string;
  colorFrom: string;
  colorTo: string;
}

export function VideoFeed({ name, isAi, score, micOn = true, cameraOn = true, videoStream, label, colorFrom, colorTo }: VideoFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = videoStream ?? null;
  }, [videoStream]);

  return (
    <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden aspect-video shadow-lg border border-slate-200 dark:border-slate-800">
      {/* Background linear */}
      <div className={`absolute inset-0 bg-linear-to-br ${colorFrom} ${colorTo} flex items-center justify-center`}>
        {videoStream && cameraOn && !isAi && (
          <video ref={videoRef} autoPlay muted playsInline className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className={`relative z-10 text-center text-white ${videoStream && cameraOn && !isAi ? 'mt-auto w-full bg-linear-to-t from-black/70 to-transparent px-4 pb-4 pt-12' : ''}`}>
          {!(videoStream && cameraOn && !isAi) && <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl mb-4 mx-auto shadow-inner border border-white/10">
            {isAi ? '🤖' : name.charAt(0).toUpperCase()}
          </div>}
          <p className="text-lg md:text-xl font-semibold text-white shadow-sm">{name}</p>
          <p className="text-white/70 text-sm">{label || (isAi ? 'AI opponent' : 'Debater')}</p>
        </div>
      </div>
      
      {/* Score Overlay */}
      <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 dark:bg-black/60 backdrop-blur-md rounded-xl text-slate-900 dark:text-white border border-white/20 shadow-sm">
        <div className="flex items-center gap-2">
          <TrendingUp className={`w-4 h-4 ${isAi ? 'text-orange-500' : 'text-green-500'}`} />
          <span className="text-xl font-bold">{score}</span>
        </div>
        <p className="text-[10px] text-slate-600 dark:text-slate-300 uppercase tracking-wider">Score</p>
      </div>

      {/* Status Icons */}
      {!isAi && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          {!micOn && (
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center shadow-md border border-white/20">
              <MicOff className="w-4 h-4 text-white" />
            </div>
          )}
          {!cameraOn && (
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center shadow-md border border-white/20">
              <VideoOff className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}