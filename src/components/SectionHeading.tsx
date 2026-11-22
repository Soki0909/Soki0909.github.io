interface SectionHeadingProps {
  id: string;
  title: string;
  /** 見出しの横に添える英字ラベル */
  label?: string;
  description?: string;
}

/**
 * ページ内の大見出し
 * ページ内リンクの移動先になるため、フォーカスできるようにしておく
 */
const SectionHeading = ({
  id,
  title,
  label,
  description,
}: SectionHeadingProps) => (
  <div className="mb-6">
    {label && (
      <p className="font-mono text-xs uppercase tracking-wider text-gray-500">
        {label}
      </p>
    )}
    <h2
      id={id}
      tabIndex={-1}
      className="mt-1 text-2xl font-bold text-gray-900 outline-none md:text-3xl"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700 md:text-base">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
