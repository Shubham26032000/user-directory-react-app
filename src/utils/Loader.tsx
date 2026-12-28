interface LoaderProps {
  isLoading: boolean;
  message?: string;
}

export function Loader({ isLoading, message = "Loading..." }: LoaderProps) {
  if (!isLoading) return null;

  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{message}</span>
    </div>
  );
}
