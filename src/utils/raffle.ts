import type { Member } from '../types';

/**
 * Executes a weighted random selection (raffle) from a list of members.
 * The weight is determined by the `validatedPosts` property of each member.
 * If a member has 3 posts, their chance of winning is 3 times higher than a member with 1 post.
 * 
 * @param members The list of participants in the raffle.
 * @returns The winning member, or null if the list is empty or no one has any valid posts.
 */
export function runWeightedRaffle(members: Member[]): Member | null {
  if (!members || members.length === 0) {
    return null;
  }

  // Calculate the total number of "tickets" in the virtual urn
  const totalTickets = members.reduce((sum, member) => sum + (member.validatedPosts || 0), 0);

  if (totalTickets === 0) {
    return null;
  }

  // Generate a random number between 0 (inclusive) and totalTickets (exclusive)
  const winningTicket = Math.floor(Math.random() * totalTickets);

  let accumulatedTickets = 0;

  for (const member of members) {
    const memberTickets = member.validatedPosts || 0;
    
    if (memberTickets === 0) {
      continue; // Skip members with no chances
    }

    accumulatedTickets += memberTickets;

    // If the accumulated tickets pass the winning ticket, this member is the winner
    if (winningTicket < accumulatedTickets) {
      return member;
    }
  }

  return null;
}
