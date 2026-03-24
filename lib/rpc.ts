import { createClient } from "@/lib/supabase/server";
import type {
  LeaderboardRow,
  WalletRow,
  PublicVoteRow,
  MyVoteHistoryRow,
} from "@/lib/types";

export async function getLeaderboard(): Promise<LeaderboardRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("leaderboard_7d");

  if (error) {
    console.error("leaderboard_7d error:", error);
    return [];
  }

  return (data ?? []) as LeaderboardRow[];
}

export async function getWallet(): Promise<WalletRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("my_vote_wallet");

  if (error) {
    return null;
  }

  return ((data ?? [])[0] ?? null) as WalletRow | null;
}

export async function getRecentPublicVotes(
  limit = 10
): Promise<PublicVoteRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("recent_public_votes", {
    p_limit: limit,
  });

  if (error) {
    console.error("recent_public_votes error:", error);
    return [];
  }

  return (data ?? []) as PublicVoteRow[];
}

export async function getMyVoteHistory(): Promise<MyVoteHistoryRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("my_vote_history");

  if (error) {
    console.error("my_vote_history error:", error);
    return [];
  }

  return (data ?? []) as MyVoteHistoryRow[];
}