import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SetLog {
  id: string;
  weight: number | "";
  reps: number | "";
}

export interface WorkoutSession {
  id: string;
  date: string;
  exercise: string;
  sets: SetLog[];
}

interface WorkoutState {
  history: WorkoutSession[];
  saveSession: (session: WorkoutSession) => void;
  getLatestPB: (exercise: string) => number;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      history: [],
      saveSession: (session) =>
        set((state) => ({
          history: [...state.history, session],
        })),
      getLatestPB: (exercise) => {
        const pastSessions = get().history.filter((s) => s.exercise === exercise);
        if (pastSessions.length === 0) return 0;

        let pb = 0;
        pastSessions.forEach((session) => {
          session.sets.forEach((set) => {
            if (typeof set.weight === "number" && set.weight > pb) {
              pb = set.weight;
            }
          });
        });
        return pb;
      },
    }),
    {
      name: "kinetic-workout-storage",
    }
  )
);
