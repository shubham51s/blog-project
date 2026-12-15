// type: "empty" | "error"
export default function AskMessage({ type, onRetry }) {
  if (type === "error") {
    return (
      <div className="margin-11" style={{ marginBottom: 0 }}>
        <p className="custom-fs-1 color-9">Something went wrong. Please try again.</p>
        <button type="button" onClick={onRetry} className="margin-7 rounded-full custom-bg-1 color-2 padding59 custom-px-2 custom-fs-1 font-medium cursor-pointer" style={{ marginBottom: 0, marginInline: 0 }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <p className="margin-11 custom-fs-1 color-4 custom-px-2" style={{ marginBottom: 0, paddingBottom: 0 }}>
      Couldn't find anything on this in StoryNest blogs. Try asking in a different way.
    </p>
  );
}
