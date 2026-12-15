import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// Colors come from your existing CSS variables
const colors = {
  baseColor: "var(--border-9)",
  highlightColor: "var(--bg-color-10)",
};

export default function AskSkeleton() {
  return (
    <div className="mt-5">
      <Skeleton count={3} {...colors} />
      <div className="mt-5">
        <Skeleton width={80} {...colors} />
        <Skeleton height={64} borderRadius={12} className="mt-2" {...colors} />
        <Skeleton height={64} borderRadius={12} className="mt-2" {...colors} />
      </div>
    </div>
  );
}
