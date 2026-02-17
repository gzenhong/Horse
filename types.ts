
export interface Activity {
  time: string;
  location: string;
  description: string;
  image?: string;
}

export interface Recommendation {
  name: string;
  reason: string;
  type: 'food' | 'stay';
}

export interface TripDay {
  day: number;
  theme: string;
  activities: Activity[];
  food: Recommendation[];
  accommodation?: Recommendation;
}

export interface TravelInfo {
  weather: string;
  houliEvents: string[];
  itinerary: TripDay[];
  sources: { title: string; uri: string }[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
