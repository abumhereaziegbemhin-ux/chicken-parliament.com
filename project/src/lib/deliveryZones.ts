export type DeliveryZone = {
  id: string;
  name: string;
  areas: string[];
  fee: number;
  estimatedMinutes: string;
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'core',
    name: 'Benin City Core',
    areas: ['Ring Road', 'Akpakpava', 'New Lagos Road', 'Sakponba Road', 'Mission Road', 'Forestry Road'],
    fee: 1000,
    estimatedMinutes: '20-30 min',
  },
  {
    id: 'north',
    name: 'Northern Benin',
    areas: ['Airport Road', 'Sapele Road', 'Aduwawa', 'Ikpoba Hill', 'Ekenwan Road'],
    fee: 1500,
    estimatedMinutes: '30-45 min',
  },
  {
    id: 'south',
    name: 'Southern Benin',
    areas: ['Siluko Road', 'Upper Siluko', 'Oka Estate', 'Textile Mill Road'],
    fee: 1500,
    estimatedMinutes: '30-45 min',
  },
  {
    id: 'east',
    name: 'Eastern Benin',
    areas: ['Ugbowo', 'Ekosodin', 'Osasogie', 'University of Benin', 'Useh'],
    fee: 2000,
    estimatedMinutes: '40-55 min',
  },
  {
    id: 'west',
    name: 'Western Benin',
    areas: ['Egor', 'Iguosa', 'Ogida', 'Evbuotubu', 'Queen Ede'],
    fee: 2000,
    estimatedMinutes: '40-55 min',
  },
  {
    id: 'outskirts',
    name: 'Outskirts & Greater Edo',
    areas: ['Oluku', 'Benin bye-pass', 'Okhia', 'Ovia North', 'Irrua', 'Ekpoma'],
    fee: 3500,
    estimatedMinutes: '60-90 min',
  },
];
