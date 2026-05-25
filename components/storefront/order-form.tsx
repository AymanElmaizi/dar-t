"use client";

import { useMemo, useState } from "react";
import { Check, CreditCard, MessageCircle, UploadCloud } from "lucide-react";
import { Button, ButtonLink } from "@/components/button";
import { paymentMethods } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";
import type { FabricOption, PaymentMethod, Product } from "@/types/database";

export function OrderForm({ locale, product }: { locale: Locale; product: Product }) {
  const dict = getDictionary(locale);
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [color, setColor] = useState(product.available_colors[0] ?? "");
  const [fabricOption, setFabricOption] = useState<FabricOption>(product.fabric_options[0] ?? "client_fabric");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("whatsapp");
  const [customer, setCustomer] = useState({ name: "", phone: "", city: "", details: "" });
  const [fileName, setFileName] = useState("");

  const whatsAppHref = useMemo(() => {
    return whatsappUrl(
      buildWhatsAppMessage({
        product,
        locale,
        color,
        fabricOption,
        paymentMethod,
        name: customer.name,
        phone: customer.phone,
        city: customer.city,
        details: customer.details
      })
    );
  }, [color, customer.city, customer.details, customer.name, customer.phone, fabricOption, locale, paymentMethod, product]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    const formData = new FormData(event.currentTarget);
    formData.set("productId", product.id);
    formData.set("color", color);
    formData.set("fabricOption", fabricOption);
    formData.set("paymentMethod", paymentMethod);

    const response = await fetch("/api/orders", {
      method: "POST",
      body: formData
    });

    setState(response.ok ? "sent" : "error");
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <input type="hidden" name="productId" value={product.id} />

      <div className="grid gap-2">
        <label className="text-sm font-medium">{dict.order.color}</label>
        <div className="flex flex-wrap gap-2">
          {product.available_colors.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setColor(item)}
              className={`moroccan-corners-sm inline-flex min-h-11 items-center gap-2 border px-4 text-sm transition ${
                color === item
                  ? "border-[color:var(--gold)] bg-[color:var(--surface-muted)]"
                  : "border-[color:var(--line)] bg-[color:var(--surface)]"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--gold)] opacity-70" />
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">{dict.product.fabric}</label>
        <div className="grid gap-2 sm:grid-cols-2">
          {(["client_fabric", "dar_tarz_fabric"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFabricOption(option)}
              className={`moroccan-corners-sm min-h-12 border px-4 text-start text-sm transition ${
                fabricOption === option
                  ? "border-[color:var(--gold)] bg-[color:var(--surface-muted)]"
                  : "border-[color:var(--line)] bg-[color:var(--surface)]"
              }`}
            >
              <span className="mb-2 inline-grid h-5 w-5 place-items-center rounded-full border border-[color:var(--gold)] text-[color:var(--gold)]">
                {fabricOption === option ? <Check size={12} /> : null}
              </span>
              <span className="block">
              {option === "client_fabric" ? dict.order.fabricClient : dict.order.fabricDar}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="customerName" label={dict.order.name} value={customer.name} onChange={(name) => setCustomer((c) => ({ ...c, name }))} />
        <Input name="phone" label={dict.order.phone} value={customer.phone} onChange={(phone) => setCustomer((c) => ({ ...c, phone }))} />
        <Input name="city" label={dict.order.city} value={customer.city} onChange={(city) => setCustomer((c) => ({ ...c, city }))} />
        <label className="grid gap-2 text-sm font-medium">
          {dict.order.payment}
          <select
            name="paymentMethod"
            value={paymentMethod}
            onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
            className="moroccan-corners-sm min-h-12 border border-[color:var(--line)] bg-[color:var(--surface)] px-4 outline-none focus:border-[color:var(--gold)]"
          >
            {paymentMethods.map((method) => (
              <option key={method.value} value={method.value}>
                {method.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium">
        {dict.order.details}
        <textarea
          name="details"
          rows={4}
          value={customer.details}
          onChange={(event) => setCustomer((c) => ({ ...c, details: event.target.value }))}
          className="moroccan-corners-sm resize-none border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 outline-none focus:border-[color:var(--gold)]"
        />
      </label>

      <label className="moroccan-corners flex min-h-24 cursor-pointer items-center gap-3 border border-dashed border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--muted)] transition hover:border-[color:var(--gold)]">
        <UploadCloud size={20} />
        <span>{fileName || dict.order.proof}</span>
        <input
          name="paymentProof"
          type="file"
          accept="image/*,.pdf"
          className="sr-only"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button disabled={state === "loading"} type="submit">
          <CreditCard size={16} />
          {state === "sent" ? (locale === "ar" ? "تم إرسال الطلب" : "Commande envoyée") : dict.order.submit}
        </Button>
        <ButtonLink href={whatsAppHref} variant="secondary" target="_blank" rel="noreferrer">
          <MessageCircle size={16} />
          {dict.order.direct}
        </ButtonLink>
      </div>

      {state === "error" ? (
        <p className="text-sm text-[color:var(--burgundy)]">
          {locale === "ar" ? "تعذر إرسال الطلب. جربي واتساب." : "Impossible d’envoyer la commande. Essayez WhatsApp."}
        </p>
      ) : null}
      {state === "sent" ? (
        <p className="moroccan-corners-sm border border-[color:var(--line)] bg-[color:var(--surface-muted)] px-4 py-3 text-sm">
          {locale === "ar"
            ? "وصل الطلب. سنراجع التفاصيل ونرد عليك قريبا."
            : "Commande recue. Nous verifierons les details et vous repondrons rapidement."}
        </p>
      ) : null}
    </form>
  );
}

function Input({
  name,
  label,
  value,
  onChange
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <input
        required
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="moroccan-corners-sm min-h-12 border border-[color:var(--line)] bg-[color:var(--surface)] px-4 outline-none focus:border-[color:var(--gold)]"
      />
    </label>
  );
}
