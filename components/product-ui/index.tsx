import { CairnlyMockup } from "./cairnly";
import { QueriouslyMockup } from "./queriously";

const registry: Record<string, () => React.ReactNode> = {
  cairnly: CairnlyMockup,
  queriously: QueriouslyMockup,
};

export function ProductMockup({ slug }: { slug: string }) {
  const Mock = registry[slug];
  if (!Mock) return null;
  return <Mock />;
}
