"use client";

import { TopAppBar } from "@/components/TopAppBar";
import { BottomNavBar } from "@/components/BottomNavBar";
import { useState, useEffect } from "react";
import { useWorkoutStore, SetLog } from "@/store/workoutStore";
import { useRouter } from "next/navigation";
import clsx from "clsx";

export default function ActiveSession() {
  const router = useRouter();
  const saveSession = useWorkoutStore((state) => state.saveSession);
  const getLatestPB = useWorkoutStore((state) => state.getLatestPB);

  const [activeSetId, setActiveSetId] = useState<string>("1");
  const [sets, setSets] = useState<SetLog[]>([
    { id: "1", weight: "", reps: "" },
  ]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  const pb = getLatestPB("Squat");

  useEffect(() => {
    setIsMounted(true);
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const addSet = () => {
    const newId = (sets.length + 1).toString();
    setSets([...sets, { id: newId, weight: "", reps: "" }]);
    setActiveSetId(newId);
  };

  const updateSet = (id: string, field: "weight" | "reps", value: string) => {
    const numValue = value === "" ? "" : Number(value);
    setSets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: numValue } : s))
    );
  };

  const handleFinish = () => {
    // Only save valid sets
    const validSets = sets.filter((s) => s.weight !== "" && s.reps !== "");
    if (validSets.length > 0) {
      saveSession({
        id: new Date().toISOString(),
        date: new Date().toISOString(),
        exercise: "Squat",
        sets: validSets,
      });
    }
    router.push("/stats");
  };

  return (
    <div className="bg-[#0e0e0e] min-h-screen">
      <TopAppBar
        showBack
        onBack={() => router.back()}
        showLiveIndicator
      />
      <main className="pt-24 px-6 max-w-2xl mx-auto pb-32">
        {/* Hero Header */}
        <header className="mb-10">
          <div className="flex justify-between items-end mb-2">
            <span className="font-label text-[10px] font-medium tracking-[0.2em] text-on-surface-variant uppercase">
              CURRENT SESSION
            </span>
            <span className="font-headline text-3xl font-bold text-primary-dim">
              {formatTime(elapsedTime)}
            </span>
          </div>
          <div className="h-[2px] w-full bg-surface-container-highest overflow-hidden">
            <div className="h-full bg-primary-container w-2/3"></div>
          </div>
        </header>

        {/* Exercise Container */}
        <section className="space-y-12">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-headline text-4xl font-bold tracking-tight uppercase">SQUAT</h2>
              <span className="material-symbols-outlined text-on-surface-variant">info</span>
            </div>

            {/* Input Labels */}
            <div className="grid grid-cols-12 gap-4 mb-4 px-2">
              <div className="col-span-2 font-label text-[10px] font-bold text-on-surface-variant tracking-widest">
                SET
              </div>
              <div className="col-span-5 font-label text-[10px] font-bold text-on-surface-variant tracking-widest text-center">
                WEIGHT (KG)
              </div>
              <div className="col-span-5 font-label text-[10px] font-bold text-on-surface-variant tracking-widest text-center">
                REPS
              </div>
            </div>

            {/* Set Rows */}
            <div className="space-y-4">
              {sets.map((set, index) => {
                const isActive = set.id === activeSetId;
                return (
                  <div
                    key={set.id}
                    onClick={() => setActiveSetId(set.id)}
                    className={clsx(
                      "grid grid-cols-12 gap-4 items-center p-4 rounded-xl cursor-pointer transition-all",
                      isActive
                        ? "bg-surface-bright ring-1 ring-primary/20"
                        : "bg-surface-container-low"
                    )}
                  >
                    <div
                      className={clsx(
                        "col-span-2 font-headline text-2xl font-bold",
                        isActive ? "text-primary" : "text-on-surface-variant"
                      )}
                    >
                      {index + 1}
                    </div>
                    <div className="col-span-5">
                      <input
                        className={clsx(
                          "w-full bg-surface-container-highest border-none rounded-lg py-4 text-center font-headline text-2xl font-bold focus:outline-none transition-all",
                          isActive
                            ? "text-primary-container ring-2 ring-primary-container focus:ring-4"
                            : "text-primary-fixed focus:ring-2 focus:ring-primary-container"
                        )}
                        placeholder="100"
                        type="number"
                        value={set.weight}
                        onChange={(e) => updateSet(set.id, "weight", e.target.value)}
                      />
                    </div>
                    <div className="col-span-5">
                      <input
                        className={clsx(
                          "w-full bg-surface-container-highest border-none rounded-lg py-4 text-center font-headline text-2xl font-bold focus:outline-none transition-all",
                          isActive
                            ? "text-primary-container ring-2 ring-primary-container focus:ring-4"
                            : "text-primary-fixed focus:ring-2 focus:ring-primary-container"
                        )}
                        placeholder="8"
                        type="number"
                        value={set.reps}
                        onChange={(e) => updateSet(set.id, "reps", e.target.value)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Set Action */}
            <button
              onClick={addSet}
              className="mt-8 w-full py-4 border-2 border-dashed border-outline-variant rounded-xl flex items-center justify-center gap-2 group active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                add_circle
              </span>
              <span className="font-label font-bold tracking-[0.2em] text-on-surface-variant">
                ADD SET
              </span>
            </button>
          </div>

          {/* Previous Session Bento Card */}
          <div className="bg-surface-container-low rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span
                className="material-symbols-outlined text-primary/20 text-6xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                history
              </span>
            </div>
            <h3 className="font-label text-[10px] font-bold text-secondary mb-4 tracking-widest">
              PREVIOUS PB
            </h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-headline text-5xl font-black text-on-surface">
                {isMounted ? (pb || "-") : "-"}
              </span>
              <span className="font-label text-xl font-medium text-on-surface-variant">
                KG
              </span>
            </div>
            {isMounted && pb > 0 && (
              <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">
                Historic Personal Best
              </p>
            )}
          </div>
        </section>

        {/* Final Action */}
        <div className="mt-16 flex flex-col gap-4">
          <button
            onClick={handleFinish}
            className="w-full bg-gradient-to-r from-primary to-primary-container py-6 rounded-full text-on-primary font-headline font-black text-xl tracking-widest uppercase shadow-[0_20px_40px_rgba(209,252,0,0.2)] active:scale-95 transition-all"
          >
            FINISH WORKOUT
          </button>
          <button
            onClick={() => router.back()}
            className="w-full py-4 rounded-full text-on-surface-variant font-label font-bold text-sm tracking-[0.3em] uppercase active:opacity-60 transition-opacity"
          >
            Discard Session
          </button>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
