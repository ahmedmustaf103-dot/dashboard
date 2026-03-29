type SectionPlaceholderProps = {
  title: string;
  description: string;
};

export function SectionPlaceholder({ title, description }: SectionPlaceholderProps) {
  return (
    <div className="section-placeholder">
      <h2 className="section-placeholder__title">{title}</h2>
      <p className="section-placeholder__text">{description}</p>
    </div>
  );
}
