import { useEffect, useState } from 'react';

/** The HTML is rendered at build time, so the current year is filled in once the page loads. */
export function useCurrentYear(): number {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}
