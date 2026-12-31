import { AdsterraIframeBanner, AdsterraNativeBanner } from "@/components/Ads";

export function AdSlotTopBanner() {
  return (
    <aside aria-label="Advertisement" className="w-full max-w-4xl mx-auto">
      {/* Desktop 728x90 Leaderboard */}
      <div className="hidden md:flex justify-center my-4">
        <AdsterraIframeBanner
          adKey="3953d9acad9f243455a15ddea49c09dc"
          width={728}
          height={90}
          scriptSrc="https://bauval.org/22/3953d9acad9f243455a15ddea49c09dc"
        />
      </div>

      {/* Mobile 320x50 Banner */}
      <div className="flex md:hidden justify-center my-3">
        <AdsterraIframeBanner
          adKey="5eca2db47db534796a72c3aca73b0527"
          width={320}
          height={50}
          scriptSrc="https://bauval.org/22/5eca2db47db534796a72c3aca73b0527"
        />
      </div>
    </aside>
  );
}

export function AdSlotNativeBanner() {
  return (
    <aside aria-label="Advertisement" className="w-full max-w-4xl mx-auto my-6">
      <AdsterraNativeBanner />
    </aside>
  );
}

export function AdSlotDisplayRectangle() {
  return (
    <aside
      aria-label="Advertisement"
      className="flex justify-center my-8 w-full max-w-3xl mx-auto"
    >
      <AdsterraIframeBanner
        adKey="a3cd94b84a11155a2b15e1d86d87a55f"
        width={300}
        height={250}
        scriptSrc="https://bauval.org/22/a3cd94b84a11155a2b15e1d86d87a55f"
      />
    </aside>
  );
}
