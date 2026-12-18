"use client";

import { useRef } from "react";

interface ExerciseVideoButtonProps {
  src?: string;
  title?: string;
  buttonLabel?: string;
}

/** Button that opens a native dialog to play a guided exercise video clip. */
export function ExerciseVideoButton({
  src = "/media/mobility/hip-flexor-lunge-reach.mp4",
  title = "Hip Flexor Lunge with Reach",
  buttonLabel = "Watch the exercise",
}: ExerciseVideoButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Ignore autoplay restrictions; user still has native controls.
      });
    }
  };

  const pauseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const closeModal = () => {
    pauseVideo();
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="group inline-flex items-center gap-3 border border-brand/50 bg-brand/5 px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.22em] text-white hover:border-brand hover:bg-brand hover:text-black transition-colors cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width="15"
          height="15"
          aria-hidden="true"
          className="text-brand group-hover:text-black transition-colors"
        >
          <path d="M5 3l15 9-15 9z" />
        </svg>
        <span>{buttonLabel}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={pauseVideo}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeModal();
          }
        }}
        className="m-auto w-[min(92vw,420px)] rounded-2xl border border-white/15 bg-[#05080F] p-4 text-white shadow-2xl shadow-black backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-brand">
              Guided Mobility
            </div>
            <div className="text-sm font-semibold text-white">{title}</div>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close video"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-lg leading-none text-slate-300 hover:border-brand hover:text-brand transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          loop
          src={src}
          className="w-full rounded-xl bg-black aspect-[9/16] max-h-[72vh] object-contain"
        />
      </dialog>
    </>
  );
}
