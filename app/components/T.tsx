/** Bilingual text. Both languages are in the HTML; CSS shows one (see html[data-lang]). */
export function T({ en, kn }: { en: React.ReactNode; kn: React.ReactNode }) {
  return <><span className="en">{en}</span><span className="kn" lang="kn">{kn}</span></>;
}
