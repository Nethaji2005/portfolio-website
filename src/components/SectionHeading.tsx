import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.45em] text-sky-300">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-heading text-3xl font-semibold text-white md:text-5xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-5 text-base leading-8 text-[#B0B0B0] md:text-lg">{description}</p>
      </Reveal>
    </div>
  );
}
