"use client";

import { useMemo } from "react";

import type { Task } from "@/types/task";

interface TaskComponentProps {
  task: Task;
  onClick?: () => void;
}

const formatBudget = (budget?: number | null) =>
  typeof budget === "number" ? `$${budget.toLocaleString()}` : "—";

const formatDate = (createdAt?: string | null) => {
  if (!createdAt) {
    return "—";
  }

  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default function TaskComponent({ task, onClick }: TaskComponentProps) {
  const { title, description } = task;

  const truncatedDescription = useMemo(() => {
    if (!description) {
      return "—";
    }

    const trimmed = description.trim();

    if (trimmed.length <= 120) {
      return trimmed;
    }

    return `${trimmed.slice(0, 117)}...`;
  }, [description]);

  return (
    <article
      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
      onClick={onClick}
    >
      <header className="mb-2 flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
          {formatBudget(task.budget)}
        </span>
      </header>

      <p className="mb-4 text-sm text-gray-600">{truncatedDescription}</p>

      <dl className="grid grid-cols-2 gap-3 text-xs text-gray-500">
        <div>
          <dt className="font-semibold text-gray-700">Created</dt>
          <dd>{formatDate(task.created_at)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-700">Applicants</dt>
          <dd>{task.applied_worker_ids?.length || 0}</dd>
        </div>
      </dl>
    </article>
  );
}
