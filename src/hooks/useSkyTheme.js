import { useEffect, useState } from "react";
import { SKY_PHASES, getSkyPhase } from "../utils/skyTheme";

export const useSkyTheme = () => {
  const [phase, setPhase] = useState(() => getSkyPhase());

  useEffect(() => {
    const tick = () => {
      const next = getSkyPhase();
      setPhase((curr) => (curr === next ? curr : next));
    };
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return { phase, ...SKY_PHASES[phase] };
};
