import "./styles.css";

export interface PageLoadingProps {
  text?: string;
}

export default function PageLoading({ text }: PageLoadingProps) {
  return (
    <div
      className="loading-overlay loading-overlay--full-screen"
      role="status"
      aria-live="polite"
      aria-label={text ?? "Loading"}
    >
      <div className="loading-box">
        <div className="loading-spinner" aria-hidden="true" />
        {text && <div className="loading-text">{text}</div>}
      </div>
    </div>
  );
}
