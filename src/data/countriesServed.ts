export type CountryCode = 'LK' | 'GB' | 'AE';

export interface CountryItem {
  readonly name: string;
  readonly countryCode: CountryCode;
  readonly flagPath: string;
  readonly flagWidth: number;
  readonly flagHeight: number;
}

export const COUNTRIES_SERVED: readonly CountryItem[] = [
  {
    name: 'Sri Lanka',
    countryCode: 'LK',
    flagPath: '/assets/flags/lk.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
  {
    name: 'United Kingdom',
    countryCode: 'GB',
    flagPath: '/assets/flags/gb.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
  {
    name: 'United Arab Emirates',
    countryCode: 'AE',
    flagPath: '/assets/flags/ae.svg',
    flagWidth: 48,
    flagHeight: 24,
  },
];
