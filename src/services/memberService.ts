import { Member, MembershipTier } from '../types';
import { MOCK_MEMBERS } from '../constants/mockData';

export class MemberService {
  private static members: Member[] = [...MOCK_MEMBERS];

  static async getMembers(filters?: {
    tier?: MembershipTier | 'All';
    search?: string;
    location?: string;
  }): Promise<Member[]> {
    await new Promise((r) => setTimeout(r, 200));
    let list = [...this.members];

    if (filters) {
      if (filters.tier && filters.tier !== 'All') {
        list = list.filter((m) => m.tier === filters.tier);
      }
      if (filters.location && filters.location !== 'All') {
        list = list.filter((m) => m.location === filters.location);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        list = list.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.email.toLowerCase().includes(q) ||
            m.tier.toLowerCase().includes(q)
        );
      }
    }
    return list;
  }

  static async getMemberById(id: string): Promise<Member | null> {
    await new Promise((r) => setTimeout(r, 150));
    return this.members.find((m) => m.id === id) || null;
  }

  static async updateMemberTier(id: string, tier: MembershipTier): Promise<Member> {
    await new Promise((r) => setTimeout(r, 200));
    const member = this.members.find((m) => m.id === id);
    if (!member) throw new Error('Member not found');
    member.tier = tier;
    return member;
  }
}
