import SourcesList from "./SourcesList";

export default function AnswerCard({ result }) {
  return (
    <div className="margin-11" style={{ marginBottom: 0 }}>
      <p className="font-10 leading-relaxed color-3">{result.answer}</p>
      {result.found && (
        <p className="font16 color-4 padding-33" style={{ paddingBottom: 0, paddingInline: 0 }}>
          Generated from StoryNest blogs
        </p>
      )}
      {result.found && result.sources?.length > 0 && <SourcesList sources={result.sources} />}
    </div>
  );
}
