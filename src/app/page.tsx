import { TopAppBar } from "@/components/TopAppBar";
import { BottomNavBar } from "@/components/BottomNavBar";
import Link from "next/link";
import clsx from "clsx";

export default function Home() {
  return (
    <>
      <TopAppBar />
      <main className="pt-24 pb-32 px-6 max-w-5xl mx-auto space-y-8">
        {/* Welcome Section */}
        <section className="space-y-1">
          <p className="font-label text-secondary text-xs tracking-widest uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> LIVE SESSION ACTIVE
          </p>
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight uppercase">
            PUSH TO <span className="text-primary-container italic">FAILURE.</span>
          </h1>
        </section>

        {/* Bento Grid: Main Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Weekly Calendar (Large Card) */}
          <div className="md:col-span-8 bg-surface-container-low p-6 rounded-xl flex flex-col gap-6">
            <div className="flex justify-between items-end">
              <h2 className="font-headline text-xl font-bold tracking-widest uppercase">TRAINING CALENDAR</h2>
              <span className="font-label text-[10px] text-zinc-500 tracking-[0.2em]">WEEK 42 / OCT 2024</span>
            </div>

            <div className="flex justify-between gap-2 overflow-x-auto hide-scrollbar">
              {[
                { day: "MON", date: "21", status: "completed" },
                { day: "TUE", date: "22", status: "completed" },
                { day: "WED", date: "23", status: "active" },
                { day: "THU", date: "24", status: "upcoming" },
                { day: "FRI", date: "25", status: "upcoming" },
                { day: "SAT", date: "26", status: "upcoming" },
                { day: "SUN", date: "27", status: "upcoming" },
              ].map((d) => (
                <div
                  key={d.day}
                  className={clsx(
                    "flex-1 min-w-[60px] flex flex-col items-center gap-4 py-4 rounded-full",
                    d.status === "active"
                      ? "bg-primary-container shadow-[0_0_20px_rgba(212,255,0,0.2)]"
                      : "bg-surface-container"
                  )}
                >
                  <span
                    className={clsx(
                      "font-label text-[10px] uppercase",
                      d.status === "active" ? "text-on-primary-container font-bold" : "text-zinc-500"
                    )}
                  >
                    {d.day}
                  </span>
                  <div
                    className={clsx(
                      "w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold",
                      d.status === "active"
                        ? "bg-on-primary-container text-primary-container"
                        : "text-zinc-400"
                    )}
                  >
                    {d.date}
                  </div>
                  {d.status === "completed" && (
                    <span className="material-symbols-outlined text-sm text-zinc-600">check_circle</span>
                  )}
                  {d.status === "active" && (
                    <span
                      className="material-symbols-outlined text-sm text-on-primary-container"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      bolt
                    </span>
                  )}
                  {d.status === "upcoming" && (
                    <span className="material-symbols-outlined text-sm text-zinc-700">radio_button_unchecked</span>
                  )}
                </div>
              ))}
            </div>

            {/* Highlighted Today Card */}
            <Link
              href="/exercise/back-squat"
              className="relative overflow-hidden bg-surface-container-high rounded-xl p-6 group cursor-pointer hover:bg-surface-bright transition-all block"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-8xl font-black">fitness_center</span>
              </div>
              <div className="flex flex-col gap-1 relative z-10">
                <span className="font-label text-[10px] text-primary-container tracking-widest font-bold">
                  UP NEXT • 18:00
                </span>
                <h3 className="font-headline text-3xl font-bold uppercase leading-tight">Leg Day - Hypertrophy</h3>
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                    <span className="text-xs font-medium">75 MIN</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-secondary text-sm">local_fire_department</span>
                    <span className="text-xs font-medium">650 KCAL</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Stats & Progress (Small Cards Cluster) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Weekly Progress Widget */}
            <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-4">
              <h3 className="font-headline text-sm font-bold tracking-widest uppercase">Weekly Completion</h3>
              <div className="flex items-end gap-2">
                <span className="font-headline text-5xl font-black text-primary-container">75%</span>
                <span className="font-label text-[10px] text-zinc-500 pb-2">3/4 SESSIONS</span>
              </div>
              {/* Custom Chart */}
              <div className="flex items-end gap-2 h-16 w-full mt-2">
                <div className="flex-1 bg-primary-container h-1/2 rounded-t-sm"></div>
                <div className="flex-1 bg-primary-container h-3/4 rounded-t-sm"></div>
                <div className="flex-1 bg-primary-container h-full rounded-t-sm"></div>
                <div className="flex-1 bg-surface-container-highest h-1/4 rounded-t-sm opacity-30"></div>
                <div className="flex-1 bg-surface-container-highest h-1/6 rounded-t-sm opacity-10"></div>
              </div>
            </div>

            {/* Secondary Metric */}
            <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <span className="material-symbols-outlined text-6xl">monitoring</span>
              </div>
              <span className="font-label text-[10px] text-zinc-500 uppercase tracking-widest">Total Volume</span>
              <span className="font-headline text-3xl font-bold">
                14,250 <span className="text-sm font-normal text-zinc-500">KG</span>
              </span>
              <div className="flex items-center gap-1 text-primary-container">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-[10px] font-bold">+12% VS LAST WEEK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Section: Popular Programs */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-xl font-bold tracking-widest uppercase">EXPLORE INTENSITY</h2>
            <button className="text-xs text-primary-container font-bold hover:underline">VIEW ALL</button>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6">
            <div className="min-w-[280px] bg-surface-container rounded-xl overflow-hidden group">
              <div className="h-40 relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="The Iron Path"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjloa9Epf3UeCS4B2v5ud1jDaYayE8AHXnOmGWatFRufiGGdkhKIZgDXoWna5HfgGlw6NIra2zWDO9UwxZT7HM2ccZxtWVRKRKVpms4Fj6HS-OVtieqIwHakDy1gvbFroHVlPdYT5441_QwNCHwVKYBmyHs6ho2Or76B9O3bKhLolufd4x0sMfuk5omaj0QxahV2ldQiZkxH_M9z6RW8By7PafuZRm09qNyWtraZCTbdHXNjYPFYGMfSKVL01P9cURdXYDzhKJXh4"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                <span className="absolute top-4 left-4 bg-secondary text-[10px] font-bold px-2 py-1 rounded text-white">
                  HARDCORE
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-headline font-bold uppercase">The Iron Path</h4>
                <p className="text-xs text-zinc-500 font-label uppercase">8 Weeks • Strength</p>
              </div>
            </div>

            <div className="min-w-[280px] bg-surface-container rounded-xl overflow-hidden group">
              <div className="h-40 relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="Kinetic Flow"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEUv-dpGXHZU6e_6-R22vsO1U39pXKMrcvWma_26RfSdsqmq1p6dxidSmGna4_rObPTFTJb57uA7u0lY6JDh1GcOrU2uTFobfEf_l_k67Flrq8Uus6KY-pG3g0NELnNMf0QGwYmwZHAP_L2kHwJO1xZjrbA13vfqCBSQgZkHCUKAqGVGBd1cFC8gwzpR0fhpTvqhyFhMrUybfKm6w4qHGdjX6oGeecxnLXoWG7rg8f71hj525s8I17GO0nwUucpq3a7tiLFbepxaQ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                <span className="absolute top-4 left-4 bg-primary-container text-[10px] font-bold px-2 py-1 rounded text-on-primary-container">
                  BURN
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-headline font-bold uppercase">Kinetic Flow</h4>
                <p className="text-xs text-zinc-500 font-label uppercase">4 Weeks • Agility</p>
              </div>
            </div>

            <div className="min-w-[280px] bg-surface-container rounded-xl overflow-hidden group">
              <div className="h-40 relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="Apex Predator"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCqTFQfcWzNLiRulvdw7DgoQ1eMKz5KPuRjSg2QjxzhJD6gbS8229OslS_xFBOA0KmK4p8xwtQ8e_IcK5sBVmDqXGotM6RMb8RSuNnk9s63ePlNn8bgCSyNaZuncjPnKaLNEpZBycs76KWEEba1hZZ-y9PG6LzWBEoMvCkawupBLwgXHvJfR8L8bMqjHPST8QZTcOgU9MRY7TyG7T6gsE9OSbYqTbSGt7EGCd5hE1-sWfYy5bmNyuYbRMLSk1-d8ab-bGkaHVuKzc"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                <span className="absolute top-4 left-4 bg-tertiary-fixed text-[10px] font-bold px-2 py-1 rounded text-on-tertiary-fixed">
                  POWER
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-headline font-bold uppercase">Apex Predator</h4>
                <p className="text-xs text-zinc-500 font-label uppercase">12 Weeks • Mass</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined font-black text-3xl">add</span>
      </button>

      <BottomNavBar />
    </>
  );
}
