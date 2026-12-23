import type { Metadata } from "next";

import { PolicyPage } from "@/components/sections/PolicyPage";
import { policies } from "@/data/policies";
import { pageMetadata } from "@/lib/metadata";

const policy = policies.revisions;

export const metadata: Metadata = {
  ...pageMetadata({ title: policy.title, description: policy.summary, path: policy.path }),
  robots: { index: policy.status === "approved" },
};

export default function RevisionPolicyPage() {
  return <PolicyPage policy={policy} />;
}
