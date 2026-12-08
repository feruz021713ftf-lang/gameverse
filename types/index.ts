export type Language = 'uz' | 'en';

export type UserRole = 'user' | 'moderator' | 'admin' | 'super_admin';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'pro';

export type TournamentStatus = 'upcoming' | 'registration' | 'ongoing' | 'completed' | 'cancelled';

export type RegistrationType = 'solo' | 'team' | 'both';

export interface Profile {
  id: string;
  gamer_id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  bio: string | null;
  country: string;
  preferred_language: Language;
  level: number;
  xp: number;
  is_pro: boolean;
  is_verified: boolean;
  is_banned: boolean;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover_url: string | null;
  icon_url: string | null;
  platform: string[];
  is_active: boolean;
  created_at: string;
}

export interface UserGame {
  id: string;
  user_id: string;
  game_id: string;
  rank: string | null;
  skill_level: SkillLevel | null;
  hours_played: number;
  is_favorite: boolean;
  game?: Game;
}

export interface Post {
  id: string;
  author_id: string;
  content: string;
  image_urls: string[];
  likes_count: number;
  comments_count: number;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
  author?: Profile;
  is_liked?: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  created_at: string;
  author?: Profile;
}

export interface Squad {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  avatar_url: string | null;
  game_id: string | null;
  owner_id: string;
  max_members: number;
  is_public: boolean;
  looking_for: string | null;
  created_at: string;
  updated_at: string;
  game?: Game;
  owner?: Profile;
  members?: SquadMember[];
  members_count?: number;
}

export interface SquadMember {
  id: string;
  squad_id: string;
  user_id: string;
  role: 'owner' | 'captain' | 'member';
  joined_at: string;
  user?: Profile;
}

export interface Tournament {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  game_id: string | null;
  cover_url: string | null;
  prize_pool: string | null;
  max_participants: number | null;
  registration_type: RegistrationType;
  status: TournamentStatus;
  start_date: string | null;
  end_date: string | null;
  rules: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  game?: Game;
  participants_count?: number;
}

export interface TournamentEntry {
  id: string;
  tournament_id: string;
  user_id: string | null;
  squad_id: string | null;
  status: 'registered' | 'checked_in' | 'eliminated' | 'winner';
  seed: number | null;
  created_at: string;
  user?: Profile;
  squad?: Squad;
}

export interface Achievement {
  id: string;
  key: string;
  title_uz: string;
  title_en: string;
  description_uz: string | null;
  description_en: string | null;
  icon_url: string | null;
  xp_reward: number;
  category: string | null;
  is_hidden: boolean;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  progress: number;
  is_unlocked: boolean;
  unlocked_at: string | null;
  achievement?: Achievement;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  data: Record<string, any>;
  is_read: boolean;
  created_at: string;
}

export interface XpTransaction {
  id: string;
  user_id: string;
  amount: number;
  reason: string;
  reference_type: string | null;
  reference_id: string | null;
  created_at: string;
}
