"use client";

import { useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import type { Comment } from "@/types/database";

export function CommentsModeration({ comments }: { comments: Comment[] }) {
  const [items, setItems] = useState(comments);

  async function update(id: string, body: Record<string, string>) {
    await fetch(`/api/admin/comments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...body } : item)));
  }

  async function remove(id: string) {
    await fetch(`/api/admin/comments/${id}`, { method: "DELETE" });
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="grid gap-4">
      {items.map((comment) => (
        <article key={comment.id} className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-medium">{comment.name}</p>
              <p className="text-xs uppercase text-[color:var(--gold)]">{comment.status}</p>
            </div>
            <div className="flex gap-2">
              <button className="tap-target moroccan-corners-sm border border-[color:var(--line)]" onClick={() => update(comment.id, { status: "approved" })} title="Approve">
                <Check size={16} className="mx-auto" />
              </button>
              <button className="tap-target moroccan-corners-sm border border-[color:var(--line)]" onClick={() => update(comment.id, { status: "rejected" })} title="Reject">
                <X size={16} className="mx-auto" />
              </button>
              <button className="tap-target moroccan-corners-sm border border-[color:var(--line)]" onClick={() => remove(comment.id)} title="Delete">
                <Trash2 size={16} className="mx-auto" />
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{comment.body}</p>
          <ReplyBox
            initial={comment.admin_reply ?? ""}
            onSave={(reply) => update(comment.id, { admin_reply: reply, status: "approved" })}
          />
        </article>
      ))}
    </div>
  );
}

function ReplyBox({ initial, onSave }: { initial: string; onSave: (value: string) => void }) {
  const [value, setValue] = useState(initial);

  return (
    <div className="mt-4 grid gap-2">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        rows={3}
        className="moroccan-corners-sm resize-none border border-[color:var(--line)] bg-[color:var(--background)] px-3 py-2 text-sm"
        placeholder="Admin reply"
      />
      <button
        type="button"
        onClick={() => onSave(value)}
        className="moroccan-corners-sm justify-self-start bg-[color:var(--text)] px-4 py-2 text-sm text-[color:var(--background)]"
      >
        Save reply
      </button>
    </div>
  );
}
