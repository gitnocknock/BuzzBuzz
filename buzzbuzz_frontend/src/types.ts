export interface Event {
  id: number;
  event_name: string;
  start_date: string;
  end_date: string;
  time_start: string;
  time_end: string;
  desc: string;
  lat: string;  
  lng: string;
  club_name?: string | null;
  pin?: string | null;
  rsvp?: string | null;
}

export interface Club {
  id: number;
  club_name: string;
  about: string;
  dues: string;
  meeting_time: string;
  time_com?: string | null;
}

