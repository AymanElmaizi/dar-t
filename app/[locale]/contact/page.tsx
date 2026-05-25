import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { InstagramMark } from "@/components/icons";
import { Reveal } from "@/components/motion/reveal";
import { brand } from "@/lib/constants";
import { isLocale, type Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";

  const items = [
    { icon: <MapPin size={18} />, label: brand.city },
    { icon: <Phone size={18} />, label: `+${brand.whatsapp}` },
    { icon: <Mail size={18} />, label: brand.email },
    { icon: <InstagramMark width={18} height={18} />, label: "Instagram" }
  ];

  return (
    <section className="container-soft py-12 md:py-20">
      <Reveal className="max-w-3xl">
        <p className="text-sm uppercase text-[color:var(--gold)]">Dar Tarz</p>
        <h1 className="font-serif-display mt-3 text-6xl leading-none md:text-8xl">
          {locale === "ar" ? "تواصلي معنا" : "Parler d’une rechma"}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[color:var(--muted)]">
          {locale === "ar"
            ? "أرسلي صورة الثوب، الفكرة أو المناسبة، وسنقترح عليك رشمة مناسبة."
            : "Envoyez le tissu, l’idée ou l’occasion, et nous vous proposerons une rechma adaptée."}
        </p>
        <ButtonLink className="mt-8" href={whatsappUrl(locale === "ar" ? "السلام عليكم دار طرز." : "Bonjour Dar Tarz.")} target="_blank" rel="noreferrer">
          <MessageCircle size={16} />
          WhatsApp
        </ButtonLink>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Reveal key={item.label}>
            <div className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-5">
              <span className="text-[color:var(--gold)]">{item.icon}</span>
              <p className="mt-4 text-lg">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
