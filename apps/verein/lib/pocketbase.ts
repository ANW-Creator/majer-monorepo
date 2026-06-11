import PocketBase from "pocketbase";

const POCKETBASE_URL =
  process.env.POCKETBASE_URL ?? "http://localhost:8090";

let _pb: PocketBase | null = null;

export function getPocketbase(): PocketBase {
  if (!_pb) {
    _pb = new PocketBase(POCKETBASE_URL);
  }
  return _pb;
}

export type TaskStatus = "open" | "in_progress" | "done";
export type TaskModule = "verein" | "trading" | "privat" | "projects";
export type ContentStatus = "draft" | "approved" | "published";
export type ContentType = "short" | "long" | "post";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: number;
  status: TaskStatus;
  module: TaskModule;
  due_date: string | null;
  created: string;
  updated: string;
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  script: string;
  status: ContentStatus;
  created: string;
  updated: string;
}

export interface AgentLog {
  id: string;
  agent_name: string;
  event: string;
  status: string;
  message: string;
  created: string;
}
