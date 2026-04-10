"use client";

import { TopAppBar } from "@/components/TopAppBar";
import { BottomNavBar } from "@/components/BottomNavBar";
import { useWorkoutStore } from "@/store/workoutStore";

import { useEffect, useState } from "react";

export default function Stats() {
  const history = useWorkoutStore((state) => state.history);
  const getLatestPB = useWorkoutStore((state) => state.getLatestPB);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute stats
  const totalVolume = history.reduce((acc, session) => {
    const sessionVolume = session.sets.reduce((setAcc, set) => {
      const weight = typeof set.weight === "number" ? set.weight : 0;
      const reps = typeof set.reps === "number" ? set.reps : 0;
      return setAcc + weight * reps;
    }, 0);
    return acc + sessionVolume;
  }, 0);

  const squatPB = getLatestPB("Squat");
  const hasHistory = history.length > 0;

  // Fake static data for presentation as requested in the design
  const timeTrained = hasHistory ? Math.round(history.length * 1.2) : 0; // ~ 1.2 hours per session
  const calories = hasHistory ? Math.round(history.length * 420) : 0; // ~ 420 calories per session

  return (
    <>
      <TopAppBar />
      <main className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
        {/* Pulse Indicator & Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
          </div>
          <h1 className="font-headline text-3xl font-bold tracking-tight uppercase">
            Performance Stats
          </h1>
        </div>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Strength Gains Chart */}
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-6 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-1">
                  Strength Gains
                </p>
                <h2 className="font-headline text-4xl font-bold text-primary-dim">
                  {hasHistory ? "+14.2%" : "0%"}
                </h2>
              </div>
              <div className="flex gap-2">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-tighter">
                  Last 30 Days
                </span>
              </div>
            </div>
            {/* Mock Chart */}
            <div className="h-48 w-full flex items-end gap-1 group-hover:opacity-90 transition-opacity">
              <div className="flex-1 bg-primary/10 rounded-t-lg h-[40%] transition-all hover:bg-primary/30"></div>
              <div className="flex-1 bg-primary/10 rounded-t-lg h-[55%] transition-all hover:bg-primary/30"></div>
              <div className="flex-1 bg-primary/10 rounded-t-lg h-[45%] transition-all hover:bg-primary/30"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[70%] transition-all hover:bg-primary/40"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[65%] transition-all hover:bg-primary/40"></div>
              <div className="flex-1 bg-primary/40 rounded-t-lg h-[85%] transition-all hover:bg-primary/60"></div>
              <div className="flex-1 bg-primary/60 rounded-t-lg h-[75%] transition-all hover:bg-primary/80"></div>
              <div className="flex-1 bg-primary rounded-t-lg h-[100%]"></div>
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-label text-on-surface-variant uppercase">
              <span>Wk 1</span>
              <span>Wk 2</span>
              <span>Wk 3</span>
              <span>Current</span>
            </div>
          </div>

          {/* Volume Lifted Summary */}
          <div className="bg-surface-container-high rounded-xl p-6 flex flex-col justify-between border-l-4 border-secondary">
            <div>
              <p className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-2">
                Total Volume
              </p>
              <h3 className="font-headline text-5xl font-black text-on-surface">
                {mounted ? (totalVolume / 1000).toFixed(1) : "0.0"}
                <span className="text-xl font-normal ml-1 text-on-surface-variant uppercase">
                  tons
                </span>
              </h3>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary">trending_up</span>
                <span className="text-sm font-medium">8.4% heavier than last month</span>
              </div>
              <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-[85%]"></div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-label text-on-surface-variant uppercase">
                <span>Target: 50.0t</span>
                <span>85% Reach</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Records Section */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="font-headline text-2xl font-bold tracking-tight uppercase">
              Personal Records
            </h2>
            <button className="text-primary text-xs font-label tracking-widest border-b border-primary/30 pb-1 hover:border-primary transition-all">
              VIEW ALL LIFTS
            </button>
          </div>
          <div className="space-y-6">
            {/* dynamic PR for Squat (tracked locally) */}
            <div className="bg-surface-container-low rounded-xl p-5 flex items-center justify-between group hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary-dim">
                  <span className="material-symbols-outlined text-3xl">weight</span>
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold uppercase tracking-tight">Back Squat</h4>
                  <p className="text-on-surface-variant text-xs uppercase font-label tracking-wide">
                    {mounted && squatPB > 0 ? "Recently Updated" : "No Data Yet"}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-headline text-3xl font-black text-on-surface">
                  {mounted ? squatPB : "0"}<span className="text-sm font-normal ml-1">kg</span>
                </div>
                <div className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">
                  {mounted && squatPB > 0 ? "Steady Progress" : "Start Logging!"}
                </div>
              </div>
            </div>

            {/* Static PR mock 1 */}
            <div className="bg-surface-container-low rounded-xl p-5 flex items-center justify-between group hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary-dim">
                  <span className="material-symbols-outlined text-3xl">fitness_center</span>
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold uppercase tracking-tight">Deadlift</h4>
                  <p className="text-on-surface-variant text-xs uppercase font-label tracking-wide">
                    Achieved 2 days ago
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-headline text-3xl font-black text-primary">
                  225.0<span className="text-sm font-normal ml-1">kg</span>
                </div>
                <div className="text-[10px] text-secondary font-label font-bold uppercase tracking-widest">
                  +5.0 kg New PR
                </div>
              </div>
            </div>

            {/* Static PR mock 2 */}
            <div className="bg-surface-container-low rounded-xl p-5 flex items-center justify-between group hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary-dim">
                  <span className="material-symbols-outlined text-3xl">horizontal_rule</span>
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold uppercase tracking-tight">Bench Press</h4>
                  <p className="text-on-surface-variant text-xs uppercase font-label tracking-wide">
                    Achieved Sep 28, 2023
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-headline text-3xl font-black text-on-surface">
                  140.0<span className="text-sm font-normal ml-1">kg</span>
                </div>
                <div className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">
                  Plateau Phase
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
            <span className="material-symbols-outlined text-primary mb-2">timer</span>
            <p className="text-[10px] font-label text-on-surface-variant uppercase">Time Trained</p>
            <p className="font-headline text-xl font-bold">{mounted ? timeTrained : 0}h</p>
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
            <span className="material-symbols-outlined text-primary mb-2">local_fire_department</span>
            <p className="text-[10px] font-label text-on-surface-variant uppercase">Calories</p>
            <p className="font-headline text-xl font-bold">{mounted ? (calories / 1000).toFixed(1) : 0}k</p>
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
            <span className="material-symbols-outlined text-primary mb-2">calendar_today</span>
            <p className="text-[10px] font-label text-on-surface-variant uppercase">Streak</p>
            <p className="font-headline text-xl font-bold">{mounted && hasHistory ? "3 Days" : "0 Days"}</p>
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
            <span className="material-symbols-outlined text-primary mb-2">award_star</span>
            <p className="text-[10px] font-label text-on-surface-variant uppercase">Level</p>
            <p className="font-headline text-xl font-bold">{mounted && hasHistory ? "Gold III" : "Bronze"}</p>
          </div>
        </div>
      </main>

      <BottomNavBar />
    </>
  );
}
