export type LeaderboardRow = {
  colleague_id: string;
  colleague_name: string;
  slug: string;
  avatar_url: string | null;
  department: string | null;
  total_votes: number;
  votes_last_7d: number;
  votes_prev_7d: number;
  score: number;
  implied_probability: number;
  odds: number;
  trend_delta: number;
  trend_direction: "up" | "down" | "flat";
  rank_position: number;
};

export type WalletRow = {
  user_id: string;
  display_name: string;
  available_votes: number;
  max_votes: number;
  last_vote_credit_at: string;
  next_vote_at: string;
};

export type PublicVoteRow = {
  vote_id: string;
  voter_id: string;
  voter_name: string;
  colleague_id: string;
  colleague_name: string;
  created_at: string;
};

export type MyVoteHistoryRow = {
  vote_id: string;
  colleague_id: string;
  colleague_name: string;
  is_anonymous: boolean;
  weight: number;
  created_at: string;
};