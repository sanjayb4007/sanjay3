import Link from "next/link";
import { StagePanel } from "@/components/frame/StagePanel";

export default function NotFound() {
  return (
    <main id="main">
      <StagePanel
        as="h1"
        tone="neutral"
        title="This page has no memory."
        sub="The link is wrong, or the page moved. Everything Maeosan does is on the homepage."
        centered
      >
        <div className="mt-10 flex justify-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-xl bg-brand-strong px-5 text-[16px] font-medium text-surface transition-colors duration-200 ease-brand hover:bg-brand-deep"
          >
            Back to the homepage
          </Link>
        </div>
      </StagePanel>
    </main>
  );
}
