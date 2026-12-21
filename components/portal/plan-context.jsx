'use client';

import { createContext, useContext, useMemo, useState } from 'react';

const PlanContext = createContext(null);

// Plan elegido en las tarjetas bento y plan sugerido según el hard cap.
export function PlanProvider({ children }) {
  const [planId, setPlanId] = useState(null); // null = automático por hard cap
  const [autoPlanId, setAutoPlanId] = useState(null);
  const value = useMemo(
    () => ({ planId, setPlanId, autoPlanId, setAutoPlanId, selected: planId || autoPlanId }),
    [planId, autoPlanId]
  );
  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  return useContext(PlanContext) || { planId: null, setPlanId: () => {}, autoPlanId: null, setAutoPlanId: () => {}, selected: null };
}
