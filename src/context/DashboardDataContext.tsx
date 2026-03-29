import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { fetchDashboardData } from "../api/dashboardApi";
import type { DashboardPayload } from "../api/types";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: DashboardPayload };

const DashboardDataContext = createContext<LoadState | undefined>(undefined);

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LoadState>({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchDashboardData();
      setState({ status: "ready", data });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to load dashboard";
      setState({ status: "error", message });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <DashboardDataContext.Provider value={state}>
      {state.status === "loading" && (
        <div className="dashboard dashboard--api-state" aria-busy="true" aria-live="polite">
          <div className="api-loading">
            <span className="api-loading__spinner" aria-hidden />
            <p className="api-loading__text">Loading dashboard…</p>
          </div>
        </div>
      )}
      {state.status === "error" && (
        <div className="dashboard dashboard--api-state" role="alert">
          <div className="api-error panel">
            <h2 className="api-error__title">Couldn’t load dashboard data</h2>
            <p className="api-error__msg">{state.message}</p>
            <button type="button" className="api-error__retry" onClick={() => void load()}>
              Retry
            </button>
          </div>
        </div>
      )}
      {state.status === "ready" && children}
    </DashboardDataContext.Provider>
  );
}

export function useDashboardData(): DashboardPayload {
  const ctx = useContext(DashboardDataContext);
  if (!ctx || ctx.status !== "ready") {
    throw new Error("useDashboardData requires a ready DashboardDataProvider");
  }
  return ctx.data;
}
