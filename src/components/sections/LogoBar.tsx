import { logoBar } from "@/data/content";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

/** Which hugeicon doubles as each firm's logo mark — same icon family, zero assets. */
const marks: Record<(typeof logoBar.logos)[number]["mark"], IconName> = {
  crane: "crane",
  hammer: "hammer",
  anvil: "anvil",
  ruler: "ruler",
  truck: "truck",
  mixer: "mixer",
  mountain: "mountain",
  building: "building",
};

/** Social-proof logo strip: a CSS marquee of client wordmarks. */
export function LogoBar() {
  return (
    <section aria-label="Trusted by" className="border-y border-line bg-paper/60 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-caption uppercase text-smoke">{logoBar.caption}</p>
        </Reveal>
        <Marquee className="mt-8" duration={34}>
          {logoBar.logos.map((logo) => (
            <span
              key={logo.name}
              className="mx-8 flex shrink-0 items-center gap-2.5 text-ink-300 transition-colors duration-300 hover:text-ink-700 sm:mx-10"
              title={logo.name}
            >
              <Icon name={marks[logo.mark]} size={22} className="opacity-80" />
              <span className="font-head text-lg font-semibold tracking-tight whitespace-nowrap uppercase">
                {logo.name}
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
