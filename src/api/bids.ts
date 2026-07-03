import { Bid } from '@/types';
let bids: Bid[] = [];

export async function getBids(): Promise<Bid[]> {
  return Promise.resolve(bids);
}
export async function placeBid(bid: Omit<Bid, 'id' | 'createdAt' | 'status'>): Promise<Bid> {
  const newBid: Bid = { ...bid, id: `b_${Date.now()}`, status: 'open', createdAt: new Date().toISOString() };
  bids = [newBid, ...bids];
  return newBid;
}