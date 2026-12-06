import type { ReactNode } from "react"

export type LegalVariant = "page" | "modal"

const LEGAL_STYLES = {
  page: {
    container: "mt-32 flex flex-col gap-12 px-4 sm:px-20 md:px-32 lg:px-44 xl:px-64 2xl:px-96",
    TitleTag: "h1",
    title: "font-bold text-3xl",
    SectionTitleTag: "h2",
    sectionTitle: "font-semibold text-xl",
    listText: "text-middle",
  },
  modal: {
    container: "flex flex-col gap-6 px-4",
    TitleTag: "h2",
    title: "font-bold text-2xl",
    SectionTitleTag: "h3",
    sectionTitle: "font-semibold text-lg",
    listText: "text-sm",
  },
} as const

type LegalDocumentProps = {
  title: string
  variant: LegalVariant
  children: ReactNode
}

export const LegalDocument = ({ title, variant, children }: LegalDocumentProps) => {
  const styles = LEGAL_STYLES[variant]
  const Title = styles.TitleTag

  return (
    <div className={styles.container}>
      <Title className={styles.title}>{title}</Title>
      {children}
    </div>
  )
}

type LegalSectionProps = {
  title: string
  variant: LegalVariant
  children: ReactNode
  ordered?: boolean
}

export const LegalSection = ({ title, variant, children, ordered = true }: LegalSectionProps) => {
  const styles = LEGAL_STYLES[variant]
  const SectionTitle = styles.SectionTitleTag
  const ListTag = ordered ? "ol" : "ul"

  return (
    <section className="flex flex-col gap-4">
      <SectionTitle className={styles.sectionTitle}>{title}</SectionTitle>
      <ListTag
        className={`${ordered ? "list-decimal" : "list-disc"} pl-12 space-y-3 ${styles.listText} text-main-black`}
      >
        {children}
      </ListTag>
    </section>
  )
}

// Nested bullet list – must live inside an <li>
export const LegalSubList = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc pl-6 space-y-3 mt-3">{children}</ul>
)