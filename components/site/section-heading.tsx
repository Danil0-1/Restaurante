import { Reveal } from "@/components/site/reveal"

type Props = {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  align?: "left" | "center"
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
