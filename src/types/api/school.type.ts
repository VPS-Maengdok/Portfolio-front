import { Country } from './country.type';

export type School = {
  id: number;
  label: string | null;
  url: string | null;
  city: string | null;
  country: Country | null;
};
