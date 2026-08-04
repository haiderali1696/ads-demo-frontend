import { OperationsTask, RoadCrewTask, PickupAlert, KanbanColumnId } from '../types';
import { MOCK_OPERATIONS_TASKS, MOCK_ROAD_CREW_TASKS, MOCK_PICKUP_ALERTS } from '../constants/mockData';

export class OperationsService {
  private static tasks: OperationsTask[] = [...MOCK_OPERATIONS_TASKS];
  private static roadCrewTasks: RoadCrewTask[] = [...MOCK_ROAD_CREW_TASKS];
  private static alerts: PickupAlert[] = [...MOCK_PICKUP_ALERTS];

  static async getTasks(): Promise<OperationsTask[]> {
    await new Promise((r) => setTimeout(r, 200));
    return [...this.tasks];
  }

  static async updateTaskColumn(taskId: string, columnId: KanbanColumnId): Promise<OperationsTask> {
    await new Promise((r) => setTimeout(r, 150));
    const task = this.tasks.find((t) => t.id === taskId);
    if (!task) throw new Error('Task not found');
    task.columnId = columnId;
    return task;
  }

  static async moveKanbanCard(cardId: string, nextStage: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 150));
    return true;
  }

  static async getRoadCrewTasks(): Promise<RoadCrewTask[]> {
    await new Promise((r) => setTimeout(r, 150));
    return [...this.roadCrewTasks];
  }

  static async getPickupAlerts(): Promise<PickupAlert[]> {
    await new Promise((r) => setTimeout(r, 100));
    return [...this.alerts];
  }
}
