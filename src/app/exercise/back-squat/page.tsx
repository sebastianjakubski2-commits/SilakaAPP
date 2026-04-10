import { BottomNavBar } from "@/components/BottomNavBar";
import Link from "next/link";
import { TopAppBar } from "@/components/TopAppBar";

export default function ExerciseDetails() {
  return (
    <>
      <TopAppBar
        showBack
        rightAction={
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-zinc-400 hover:text-[#D4FF00] transition-colors cursor-pointer">
              favorite
            </span>
            <span className="material-symbols-outlined text-zinc-400 hover:text-[#D4FF00] transition-colors cursor-pointer">
              share
            </span>
          </div>
        }
      />
      <main className="pt-16 pb-32">
        {/* Hero Video Section */}
        <section className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
          <img
            className="w-full h-full object-cover opacity-60"
            alt="Barbell Back Squat Hero"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB97IeqLZswjLLNTLLYCDemncMzRGvvluMvujvhVlq6rLwuWL9ynWCEUiVr27Wj7bAAZFdOhFsJ6ZYYY1BWVoDmEBYWIVhFiTkloCrt2fc81bxpAUZyi5CHnpQhQTkbizC4PGENYIiRPNTCIBbaOCaxcTwHHb0Ei9dFe1CqRVlFkmZsRXPSEGJTvX8EiSfHnpuekojfcpWUGV61Z3D07T0rT3WFYslmSfOF8H-4GlIC7mXTuNN7LaEQItODyFDyx5kM2D7ntuyWF90"
          />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <button className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container active:scale-90 transition-all duration-300 shadow-[0_0_30px_rgba(209,252,0,0.4)]">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                play_arrow
              </span>
            </button>
          </div>
          {/* Floating Stat Overlay */}
          <div className="absolute bottom-6 left-6 z-20 flex gap-4">
            <div className="bg-surface-container/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
              <p className="text-[10px] text-zinc-400 font-label tracking-widest uppercase">Target</p>
              <p className="text-sm font-bold text-primary">Quadriceps</p>
            </div>
            <div className="bg-surface-container/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
              <p className="text-[10px] text-zinc-400 font-label tracking-widest uppercase">Difficulty</p>
              <p className="text-sm font-bold text-secondary">Advanced</p>
            </div>
          </div>
        </section>

        {/* Exercise Title & Core Info */}
        <section className="px-6 mt-8 max-w-5xl mx-auto">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter leading-none mb-2 uppercase">
                BARBELL BACK SQUAT
              </h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center text-secondary">
                  <span className="material-symbols-outlined text-sm">local_fire_department</span>
                  <span className="text-xs font-label ml-1">420 KCAL/HR</span>
                </div>
                <span className="text-zinc-700">•</span>
                <div className="flex items-center text-zinc-400">
                  <span className="material-symbols-outlined text-sm">timer</span>
                  <span className="text-xs font-label ml-1 uppercase">COMPLEX MOVEMENT</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <Link href="/move/session" className="bg-primary-container text-on-primary-container px-8 py-4 rounded-full font-bold text-sm tracking-widest active:scale-95 transition-all inline-block">
                START LOGGING
              </Link>
            </div>
          </div>
        </section>

        {/* Instruction Bento Grid */}
        <section className="px-6 mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
          {/* Large Gallery Card */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-xs font-label tracking-[0.2em] text-zinc-500 uppercase">Form Gallery</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden group">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Side view"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfm7e7hP0NuQ6R8zSWDiLti3ys09Uq9OzbRdezBKDubVDv9pwctwq4d_dp0K2WjKu3MX4sc6TFw7tWIun6mtTX0l0RYjm5tzM6hdaDCjnJutvVsBj3c5f1L5IyVBVVaIC8o4nA0ohWzBv1m5yfqPJPbTRoaHYWLbjDRZ4sepy5Te8k8AJxER3AH3AynvFdy1KTI0usaUrE2vP7lnITSvfRzvR7086JJAwlZOHBmSbL_SJymMzP9FLxGZr_M9RFC3ipydcZoYM_qzg"
                />
              </div>
              <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden group">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Bottom depth"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2DuY_Zcnor3gJq2zFeyGIgXvPg1_1w9skEjVnHSW5Lfpb0NtU_M9p0ydyIAmtBYeOH6wxOjK492uCaaVINFqvnhPb6cycvuKIqU6723wUcmU95O_7axEAl-8bO2XHZ8lyhdIKp_m03TPZ_RE5hX9mU3caFoZ_MVJ19AdU6qw7DHZVLBkGeIvbx6UbtwBiy7MMIkJB51WZQ0Pc8PmA785kZ5yuL48uZirhO4AEqB5jZ1P-c_F3NWP1HBSAyaY9to97sCfx0s8SgI0"
                />
              </div>
              <div className="col-span-2 aspect-[21/9] bg-surface-container-high rounded-xl overflow-hidden group">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Rear view"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuActNiQGlXHv8Hj9HtEcmKZvD5cCG5UjODpl4uaEK-kCUuuHlWS9ruW4rdQXulc_oCp2-Oajcc_NaqRwZZYyovzGnoKvvJ8JULp_jWQW18KZzfhhfsGXC02Ycx_HRv7Rj87ohTrzGEUslgJCl4pxw-p6T_dobLaYHVrnJkkFmGfDS5HrVaV_FJ3KBzVuab5m9zHGUAa6PRKXt8Dyh589UZV2h9ytOPE_2pNEaJmrNa3MzADKFE2ziZLNApAUhwV_VtSdTAzNMCnXBs"
                />
              </div>
            </div>
          </div>

          {/* Steps Section */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-xs font-label tracking-[0.2em] text-zinc-500 uppercase">Technical Execution</h3>
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Set the Rack",
                  desc: "Adjust the barbell to just below shoulder height. Step under the bar and rest it across your traps.",
                },
                {
                  step: "02",
                  title: "Unrack & Brace",
                  desc: "Take two steps back. Set feet shoulder-width apart, toes slightly out. Inhale deeply and brace your core.",
                },
                {
                  step: "03",
                  title: "The Descent",
                  desc: "Push hips back and bend knees. Keep chest high. Descend until thighs are at least parallel to the floor.",
                },
                {
                  step: "04",
                  title: "Drive Up",
                  desc: "Drive through your mid-foot to return to start position. Exhale at the top of the movement.",
                },
              ].map((s) => (
                <div key={s.step} className="flex gap-6 items-start">
                  <span className="text-4xl font-headline font-bold text-primary-dim/30 leading-none">{s.step}</span>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{s.title}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Muscle Map & Focus */}
        <section className="px-6 mt-16 max-w-5xl mx-auto">
          <div className="bg-surface-container-low rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                <h3 className="text-xs font-label tracking-[0.2em] text-zinc-500 uppercase">Kinetic Focus</h3>
              </div>
              <h4 className="text-3xl font-headline font-bold tracking-tight">Prime Mover: Quadriceps</h4>
              <p className="text-zinc-400 leading-relaxed">
                The back squat is the &quot;King of Exercises,&quot; recruiting the quadriceps, gluteus maximus, hamstrings, and the entire posterior chain for stabilization.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-surface-container-high rounded-xl">
                  <p className="text-[10px] text-zinc-500 uppercase mb-1">Secondary</p>
                  <p className="font-bold text-primary">Glutes & Core</p>
                </div>
                <div className="p-4 bg-surface-container-high rounded-xl">
                  <p className="text-[10px] text-zinc-500 uppercase mb-1">Type</p>
                  <p className="font-bold text-primary">Compound</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-64 h-80 bg-surface-container-highest rounded-full flex items-center justify-center overflow-hidden border border-white/5">
                <img
                  className="w-full h-full object-cover grayscale opacity-40 mix-blend-luminosity"
                  alt="Anatomical map"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRbYAUiVPvKSDnTO0t1j3K_OXrVXazdBYl2_u5F46OLDx0SuyNNF2UGNBVKnWnPeMZR9PmXed5tzyrChXyzDRdl6LbWqeuVB0BkIt92Tb8qfwegtSbo43U--frdEX1qWL6qLxDjDNpfJ2xnpu9hwBk8d_wO3Z_DtuDDk0KEJ6Or464825cFUloTbW0c_gcYIaxN6cLWUE0NhECo2vbqUE2_lVTxvh0c4kbbh4eEM1xt8Zuws9o3wxNgBRAFVEUnD3ZWWgA-Zf5kTo"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action Bar (Fixed Mobile CTA) */}
      <div className="md:hidden fixed bottom-24 left-0 w-full px-6 z-40">
        <Link
          href="/move/session"
          className="w-full bg-primary-container text-on-primary-container h-16 rounded-full font-bold text-sm tracking-[0.2em] flex items-center justify-center gap-2 active:scale-90 transition-all shadow-[0_10px_30px_rgba(209,252,0,0.3)]"
        >
          <span className="material-symbols-outlined">add_task</span>
          START LOGGING
        </Link>
      </div>

      <BottomNavBar />
    </>
  );
}
