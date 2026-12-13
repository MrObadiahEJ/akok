export function FieldError({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-rust-600">
      {children}
    </p>
  );
}
