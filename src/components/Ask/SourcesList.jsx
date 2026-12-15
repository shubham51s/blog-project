import SourceItem from "./SourceItem";

export default function SourcesList({ sources }) {
  return (
    <div className="margin-11" style={{ marginBottom: 0 }}>
      <p className="custom-fs-1 font-semibold color1 margin-7" style={{ marginTop: 0, marginInline: 0 }}>
        Sources
      </p>
      <div className="flex flex-col custom-gap-5">
        {sources.map((source) => (
          <SourceItem key={source._id} item={source} />
        ))}
      </div>
    </div>
  );
}
