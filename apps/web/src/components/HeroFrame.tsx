import type { ReactNode } from "react";

/**
 * HeroFrame
 * ---------
 * Wraps the main nav + hero (Figma node 534:5253). Renders the looping
 * particle/bokeh background video and clips the bottom corners with a
 * 64px radius:
 *
 *   background: linear-gradient(0deg,
 *     rgba(15,15,15,0.50) 0%,
 *     rgba(15,15,15,0.50) 100%), #100A08;
 *   border-bottom-left-radius: 64px;
 *   border-bottom-right-radius: 64px;
 *
 * Architecture note — the 50% darkening overlay is applied here as ONE
 * full-frame layer between the video and the foreground content (NOT
 * per-child). An earlier version split the overlay onto <Navbar /> and
 * <Hero /> individually so the navbar would have a backdrop for its
 * `backdrop-filter: blur()` to bite on. The side effect was visible:
 * Navbar = blur + 50% tint over raw video, Hero = 50% tint over raw
 * video, so the bokeh particles read soft inside the navbar but crisp
 * inside the hero, leaving a seam where the two met. With a single
 * frame-level overlay, the Navbar's backdrop-blur reads the *already-
 * tinted* video and the tint is mathematically uniform across both
 * children — matching the Figma render.
 *
 * The `<TopBar />` (social/help strip) is intentionally rendered ABOVE
 * this frame — it's a sibling node in Figma, not a child.
 *
 * Video asset: `public/videos/hero-bg.mp4`. If the video fails to load,
 * a tinted radial-gradient fallback (purple/blue glow on #100a08)
 * stays visible underneath.
 */
export function HeroFrame({
  children,
  videoSrc = "/videos/hero-bg.mp4",
}: {
  children: ReactNode;
  /**
   * Path to the background MP4. Defaults to the home-page bokeh loop;
   * override per-page when a section needs its own footage (e.g. the
   * About → How We Operate page uses `/videos/how-we-operate-bg.mp4`).
   */
  videoSrc?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-bl-[64px] rounded-br-[64px]">
      {/* 1. Base color matching Figma's `#100A08`. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0f0f0f]/50 rounded-bl-[64px] rounded-br-[64px]"
      />

      {/* 2. Static gradient fallback — visible while the video loads or
            if the asset is missing entirely. Tinted radial glows match
            the bokeh particles in the design's video. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-bl-[64px] rounded-br-[64px]"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 15% 20%, rgba(199, 53, 255, 0.18), transparent 35%)",
            "radial-gradient(circle at 80% 70%, rgba(0, 149, 223, 0.16), transparent 40%)",
            "radial-gradient(circle at 60% 30%, rgba(255, 100, 200, 0.08), transparent 30%)",
          ].join(", "),
        }}
      />

      {/* 3. Looping background video. Browsers that don't find the
            source simply leave the gradient fallback visible. The
            0.7 opacity dims the footage so the foreground darkening
            overlay (layer 4) can push contrast high enough for the
            hero copy to stay readable on bright bokeh frames. */}
      <video
        key={videoSrc}
        className="absolute inset-0 size-full object-cover pointer-events-none rounded-bl-[64px] rounded-br-[64px]"
        style={{ opacity: 0.7 }}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        {/* If you encode a webm later, add it as the first <source> so
            browsers that support it can pick the smaller file. */}
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* 4. The rgba(15,15,15,0.8) darkening overlay — one full-frame
            layer over the video. Applying it here (rather than on each
            child) means Navbar's backdrop-blur reads the already-tinted
            video, so the tint is identical under the navbar and the
            hero with no visible seam. The opacity is bumped above
            Figma's spec'd 0.5 (and combined with the 0.7 video opacity
            on layer 3) to keep hero copy legible across every page's
            background footage. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-bl-[64px] rounded-br-[64px]"
        style={{ backgroundColor: "rgba(15, 15, 15, 0.8)" }}
      />

      {/* 5. Foreground content. `relative` gives it its own stacking
            context so it always renders above the absolutely-positioned
            background and overlay layers above. */}
      <div className="relative flex flex-col items-center w-full">
        {children}
      </div>
    </div>
  );
}
