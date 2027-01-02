import { AthleteData } from '../types/AthleteData';

interface GetYears {
  athletes: AthleteData[];
  /** A year to list before the history has entries for it, e.g. the current year in January. */
  includeYear?: number;
}

export const getYears = ({ athletes, includeYear }: GetYears): number[] => athletes
  .map((athlete) => athlete.ytd.map((ytd) => new Date(ytd.date).getFullYear()))
  .flat(1)
  .concat(includeYear ? [includeYear] : [])
  .filter((value, index, self) => index === self.findIndex((year) => (
    year === value
  )))
  .sort();
