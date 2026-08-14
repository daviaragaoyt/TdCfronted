export interface Member {
  id: string;
  name: string;
  instagramHandle: string;
  avatarUrl: string;
  validatedPosts?: number;
  chances: number;
}

export interface Post {
  id: string;
  mediaId: string;
  mediaUrl: string | null;
  createdAt: string;
  member: Member;
}

export interface RaffleResult {
  winner: Member;
  totalTickets: number;
  timestamp: Date;
}
