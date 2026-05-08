/**
 * Shared body section for the Web Design & Development sub-service
 * pages. Renders the heading + intro paragraphs as a centered single
 * column on the cream surface that the parent service page transitions
 * into. Matches the visual rhythm of the FAQ sections so the page
 * doesn't feel half-finished while real body copy is being written.
 */
export function SubServiceIntro({
  heading,
  paragraphs,
}: {
  heading: string;
  paragraphs: readonly string[];
}) {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] pt-[100px] pb-[100px] rounded-tl-[64px] rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-[24px] items-start max-w-[940px] w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
          {heading}
        </h2>
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full"
          >
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
