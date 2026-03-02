import { Task, statusConfig } from "@/data/mockData";
import { PriorityBadge } from "./StatusBadge";

interface TaskRowProps {
  task: Task;
  showReason?: boolean;
  showDueDate?: boolean;
}

export function TaskRow({ task, showReason = false, showDueDate = false }: TaskRowProps) {
  return (
    <div className="bg-card border border-border rounded-lg px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3">
      <span className={`w-2 h-2 rounded-full shrink-0 ${statusConfig[task.status].colorClass}`} />
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          <span className="text-[10px] sm:text-[11px] text-muted-foreground font-mono">{task.id}</span>
          <span className="text-xs sm:text-sm font-medium text-card-foreground truncate">{task.title}</span>
          {showDueDate && (
            <span className="text-[10px] sm:text-[11px] text-muted-foreground">
              {new Date(task.dueDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
            </span>
          )}
        </div>
        {showReason && task.blockedReason && <p className="text-[10px] sm:text-xs text-status-blocked mt-0.5">{task.blockedReason}</p>}
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <PriorityBadge priority={task.priority} />
        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-[8px] sm:text-[10px] font-bold">
          {task.assignee.avatar}
        </div>
      </div>
    </div>
  );
}
