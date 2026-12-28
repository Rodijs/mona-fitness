// "Featured on" badge row shown directly above the footer on the homepage.
// To add a badge, add another <li> with the same class names: the row wraps
// and stays centered on narrow screens.

const BADGE_ITEM =
  "opacity-60 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0 focus-within:opacity-100 focus-within:grayscale-0";

export default function FeaturedOn() {
  return (
    <section aria-labelledby="featured-on" className="px-5 pb-8 pt-2 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3">
        <h2
          id="featured-on"
          className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
        >
          Featured on
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <li className={`${BADGE_ITEM} [&_img]:h-9 [&_img]:w-auto`}>
            {/* Product Hunt's follow badge; its HTML entities written as plain
                characters and its fixed 250×54 size scaled to the row height. */}
            <a href="https://www.producthunt.com/products/mona-fitness?utm_source=badge-follow&utm_medium=badge&utm_source=badge-mona-fitness" target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=1401478&theme=neutral" alt="MONA Fitness - Workout challenges with friends, reps counted by camera | Product Hunt" width="250" height="54" />
            </a>
          </li>
          <li
            className={`${BADGE_ITEM} [&_a]:flex [&_a]:h-9 [&_a]:items-center [&_a]:rounded-[10px] [&_a]:border-2 [&_a]:border-[#2f2f2f] [&_a]:bg-white [&_a]:px-3 [&_img]:h-[22px] [&_img]:w-auto`}
          >
            {/* Badge markup is the provider's, kept unchanged. Their logo has
                dark lettering, so it sits on a white block the same height
                and shape as the other badges. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <a href="https://startupfa.me/s/mona?utm_source=mona.fitness" target="_blank"><img src="https://startupfa.me/images/logo.svg" alt="Startup Fame" width="208" height="36" /></a>
          </li>
          <li className={`${BADGE_ITEM} [&_img]:!h-9 [&_img]:!w-auto`}>
            {/* Launch Llama's badge, with its inline styles turned into JSX. */}
            <span style={{ display: "inline-block", textAlign: "center", fontFamily: "system-ui,sans-serif", lineHeight: 1 }}>
              <a href="https://tools.launchllama.co/products/mona-fitness" target="_blank" rel="noopener noreferrer" style={{ display: "block", lineHeight: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://tools.launchllama.co/featured-badge.png?v=2" alt="Launch Llama Tools" width="200" height="52" style={{ display: "block", border: 0 }} />
              </a>
              <a href="https://mcpshelf.co/?utm_source=badge&utm_medium=referral" target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: "-2px", paddingTop: 0, fontSize: "7px", fontWeight: 600, color: "#888", textDecoration: "none", lineHeight: 1, letterSpacing: "0.02em" }}>
                Launch your MCP
              </a>
            </span>
          </li>
          <li className={`${BADGE_ITEM} [&_img]:h-9 [&_img]:w-auto [&_img]:object-contain`}>
            {/* SaaSHub's badge, with its inline style turned into JSX. */}
            <a href="https://www.saashub.com/mona-fitness?utm_source=badge&utm_campaign=badge&utm_content=mona-fitness&badge_variant=color&badge_kind=approved" target="_blank">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="MONA Fitness badge" style={{ maxWidth: "150px" }} />
            </a>
          </li>
          <li className={`${BADGE_ITEM} [&_img]:h-9 [&_img]:w-auto`}>
            {/* AltHunt's badge, kept unchanged (it only comes with "Featured
                on" in the picture). */}
            <a href="https://althunt.io/compare/mona-fitness-vs-gymrat" target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://althunt.io/api/badge/mona-fitness-vs-gymrat.svg?style=featured&theme=light" alt="Featured on AltHunt" width="168" height="36" />
            </a>
          </li>
          <li className={`${BADGE_ITEM} [&_img]:h-9 [&_img]:w-auto`}>
            {/* SaaSBottle's badge, kept unchanged apart from JSX syntax. */}
            <a href="https://www.saasbottle.com" target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://www.saasbottle.com/badges/featured-light.svg" alt="Featured on SaaSBottle" width="220" height="54" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
