import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export type BackgroundTheme =
  | 'minimal'
  | 'nature'
  | 'mountains'
  | 'galaxy'
  | 'ocean'
  | 'heaven'
  | 'cyber'
  | 'anime'
  | 'productivity'
  | 'custom';

interface WorkspaceProps {
  children: React.ReactNode;
  theme: 'light' | 'dark';
  backgroundTheme: BackgroundTheme;
  customImageUrl?: string;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  children,
  theme,
  backgroundTheme,
  customImageUrl,
}) => {
  // Define mesh gradient blobs for each background theme
  const renderBackgroundBlobs = () => {
    switch (backgroundTheme) {
      case 'nature':
        return (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-400/20 dark:bg-emerald-500/10 blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-teal-400/20 dark:bg-teal-600/10 blur-[150px]" />
            <div className="absolute top-[40%] right-[20%] w-[35%] h-[35%] rounded-full bg-sage-400/10 dark:bg-emerald-900/10 blur-[100px]" />
          </>
        );
      case 'mountains':
        return (
          <>
            <div className="absolute top-[-15%] right-[-5%] w-[55%] h-[55%] rounded-full bg-slate-400/20 dark:bg-indigo-950/20 blur-[130px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[65%] h-[65%] rounded-full bg-sky-900/15 dark:bg-slate-900/40 blur-[160px]" />
            <div className="absolute top-[30%] left-[25%] w-[40%] h-[40%] rounded-full bg-indigo-400/10 dark:bg-violet-950/15 blur-[120px]" />
          </>
        );
      case 'galaxy':
        return (
          <>
            <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-purple-600/20 dark:bg-indigo-950/30 blur-[130px] animate-pulse-slow" />
            <div className="absolute bottom-[-15%] right-[-5%] w-[60%] h-[60%] rounded-full bg-indigo-500/15 dark:bg-[#7C83FF]/10 blur-[160px]" />
            <div className="absolute top-[35%] right-[25%] w-[35%] h-[35%] rounded-full bg-pink-500/10 dark:bg-purple-950/20 blur-[100px]" />
          </>
        );
      case 'ocean':
        return (
          <>
            <div className="absolute top-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-cyan-400/20 dark:bg-cyan-950/20 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-blue-500/20 dark:bg-blue-950/20 blur-[140px]" />
            <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-teal-500/10 dark:bg-teal-950/15 blur-[100px]" />
          </>
        );
      case 'heaven':
        return (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-pink-300/30 dark:bg-pink-900/10 blur-[130px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sky-200/40 dark:bg-sky-950/20 blur-[140px]" />
            <div className="absolute top-[35%] left-[25%] w-[35%] h-[35%] rounded-full bg-amber-100/30 dark:bg-amber-950/10 blur-[110px]" />
          </>
        );
      case 'cyber':
        return (
          <>
            <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-500/25 dark:bg-fuchsia-950/20 blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] rounded-full bg-cyan-400/20 dark:bg-cyan-950/20 blur-[150px]" />
            <div className="absolute top-[40%] right-[30%] w-[30%] h-[30%] rounded-full bg-violet-600/15 dark:bg-violet-950/25 blur-[100px]" />
          </>
        );
      case 'anime':
        return (
          <>
            <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-sky-400/25 dark:bg-sky-500/15 blur-[110px]" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[55%] h-[55%] rounded-full bg-rose-400/25 dark:bg-rose-500/15 blur-[130px]" />
            <div className="absolute top-[35%] left-[35%] w-[30%] h-[30%] rounded-full bg-amber-300/15 dark:bg-amber-500/10 blur-[90px]" />
          </>
        );
      case 'productivity':
        return (
          <>
            <div className="absolute top-[-15%] left-[-5%] w-[45%] h-[45%] rounded-full bg-gray-400/20 dark:bg-gray-800/25 blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-400/15 dark:bg-amber-500/5 blur-[140px]" />
            <div className="absolute top-[35%] right-[35%] w-[35%] h-[35%] rounded-full bg-slate-400/10 dark:bg-gray-900/30 blur-[100px]" />
          </>
        );
      case 'custom':
        return null;
      case 'minimal':
      default:
        return (
          <>
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/5 dark:bg-indigo-500/[0.02] blur-[150px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-500/5 dark:bg-purple-500/[0.02] blur-[150px]" />
          </>
        );
    }
  };

  // Base background style based on theme mode
  const bgBaseClass =
    theme === 'dark'
      ? 'bg-[#09090B] text-gray-100'
      : 'bg-[#F7F8FC] text-gray-900';

  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden ${bgBaseClass} transition-colors duration-300`}>
      {/* Background Image / Custom Theme layer */}
      {backgroundTheme === 'custom' && customImageUrl ? (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
          style={{ backgroundImage: `url(${customImageUrl})` }}
        >
          {/* Subtle dark or light overlay to keep text legible */}
          <div className="absolute inset-0 bg-white/70 dark:bg-black/85 backdrop-blur-[3px]" />
        </div>
      ) : (
        /* Mesh Blobs container */
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none transition-all duration-500">
          {renderBackgroundBlobs()}
        </div>
      )}

      {/* Main App Workspace Canvas */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};
