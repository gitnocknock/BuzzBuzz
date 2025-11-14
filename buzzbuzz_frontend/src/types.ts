export interface Event {
  id: number;
  event_name: string;
  date: string;
  time: string;
  desc: string;
  lat: string;  
  lng: string;
  club: string;
  pin?: string | null
}

export interface Club {
  id: number;
  club_name: string;
  club_desc: string;
}

