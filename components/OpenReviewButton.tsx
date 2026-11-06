'use client';

export default function OpenReviewButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('tat:open-review'))}
      className={className}
    >
      {children}
    </button>
  );
}
