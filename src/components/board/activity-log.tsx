"use client";

import { useTaskStore } from "@/lib/task-store";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { History, Move, Plus, Trash2, Edit } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function ActivityLog() {
  const activityLog = useTaskStore((state) => state.activityLog);

  const getIcon = (action: string) => {
    switch (action) {
      case "create":
        return <Plus className="h-4 w-4 text-green-500" />;
      case "update":
        return <Edit className="h-4 w-4 text-blue-500" />;
      case "move":
        return <Move className="h-4 w-4 text-yellow-500" />;
      case "delete":
        return <Trash2 className="h-4 w-4 text-red-500" />;
      default:
        return <History className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <History className="mr-2 h-4 w-4" />
          Activity Log
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Activity Log</SheetTitle>
          <SheetDescription>
            Recent actions on the board.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-6 relative border-l border-muted ml-3">
          {activityLog.length === 0 ? (
            <p className="text-sm text-muted-foreground pl-6">No activity yet.</p>
          ) : (
            activityLog.map((log) => (
              <div key={log.id} className="relative pl-6 pb-2">
                <span className="absolute -left-2 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-background ring-2 ring-muted">
                   {getIcon(log.action)}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium leading-none">
                    {log.details || `Task ${log.action}d`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    "{log.taskTitle}" • {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
