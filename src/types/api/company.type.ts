import { Country } from './country.type';

export type Company = {
  id: number;
  label: string | null;
  url: string | null;
  city: string | null;
  country: Country | null;
};
