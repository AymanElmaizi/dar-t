"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/button";
import type { Locale } from "@/lib/i18n";

export function CommentForm({ productId, locale }: { productId: string; locale: Locale }) {
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setState("loading");
    const response = await fetch("/api/comments", {
      method: "POST",
      body: JSON.stringify({
        productId,
        name: formData.get("name"),
        body: formData.get("body")
      }),
      headers: { "Content-Type": "application/json" }
    });

    setState(response.ok ? "sent" : "error");
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <input
        name="name"
        required
        minLength={2}
        placeholder={locale === "ar" ? "الاسم" : "Nom ou pseudo"}
        className="moroccan-corners-sm border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 outline-none transition focus:border-[color:var(--gold)]"
      />
      <textarea
        name="body"
        required
        minLength={6}
        rows={4}
        placeholder={locale === "ar" ? "السؤال أو التعليق" : "Question ou commentaire"}
        className="moroccan-corners-sm resize-none border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 outline-none transition focus:border-[color:var(--gold)]"
      />
      <Button disabled={state === "loading"} className="justify-self-start">
        <Send size={16} />
        {state === "sent"
          ? locale === "ar"
            ? "تم الإرسال"
            : "Envoyé"
          : locale === "ar"
            ? "إرسال"
            : "Envoyer"}
      </Button>
      {state === "error" ? (
        <p className="text-sm text-[color:var(--burgundy)]">
          {locale === "ar" ? "تعذر إرسال التعليق." : "Impossible d’envoyer le commentaire."}
        </p>
      ) : null}
    </form>
  );
}
