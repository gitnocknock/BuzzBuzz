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
  event_location: string;
  event_category?: string | null;
  startDateTime?: string | null;
  endDateTime?: string | null;
}

export interface Club {
  id: number;
  club_name?: string | null;
  about?: string | null;
  dues?: string;
  meeting_time?: string | null;
  time_commitment?: string | null;
  url: string | null;
  contact_email?: string | null;
  category?: string | null;
}




export interface EnhancedEvent extends Event {

}


