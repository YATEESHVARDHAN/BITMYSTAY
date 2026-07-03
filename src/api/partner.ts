export interface PartnerStats { openBids: number; acceptanceRate: number; bidRevenue: number; occupancy: number; }

export async function getPartnerStats(): Promise<PartnerStats> {
  return Promise.resolve({ openBids: 0, acceptanceRate: 0, bidRevenue: 0, occupancy: 72 });
}
export async function getRevenueSeries(): Promise<number[]> {
  return Promise.resolve([40,55,48,60,58,65,62,70,66,74,71,78,75,80]);
}