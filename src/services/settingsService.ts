import { TeamMemberRole, WorkspaceSettings } from '../types';
import { MOCK_TEAM_MEMBERS, MOCK_WORKSPACE_SETTINGS } from '../constants/mockData';

export class SettingsService {
  private static teamMembers: TeamMemberRole[] = [...MOCK_TEAM_MEMBERS];
  private static workspaceSettings: WorkspaceSettings = { ...MOCK_WORKSPACE_SETTINGS };

  static async getWorkspaceSettings(): Promise<WorkspaceSettings> {
    await new Promise((r) => setTimeout(r, 150));
    return { ...this.workspaceSettings };
  }

  static async updateWorkspaceSettings(settings: Partial<WorkspaceSettings>): Promise<WorkspaceSettings> {
    await new Promise((r) => setTimeout(r, 200));
    this.workspaceSettings = { ...this.workspaceSettings, ...settings };
    return { ...this.workspaceSettings };
  }

  static async getTeamMembers(): Promise<TeamMemberRole[]> {
    await new Promise((r) => setTimeout(r, 150));
    return [...this.teamMembers];
  }

  static async toggleMemberStatus(id: string): Promise<TeamMemberRole> {
    await new Promise((r) => setTimeout(r, 150));
    const member = this.teamMembers.find((m) => m.id === id);
    if (!member) throw new Error('Team member not found');
    member.status = !member.status;
    return { ...member };
  }
}
