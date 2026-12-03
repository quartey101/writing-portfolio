export interface PortfolioEntry {
  id: string;
  slug: string;
  entry_number: number;
  title: string;
  subtitle: string | null;
  genre: string | null;
  summary: string | null;
  body: string;
  cover_image_url: string | null;
  read_minutes: number;
  position: number;
  published_at: string;
  updated_at: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  created_at: string;
}
