import type { Metadata } from "next";
import "@/components/sites/runpod/runpod.css";

export const metadata: Metadata = {
  title: {
    absolute: "The AI Developer Cloud | Runpod",
  },
  description:
    "GPU cloud computing made simple. Experiment, train, fine-tune, deploy, and scale AI workloads on one platform. Pay only for what you use, billed by the millisecond.",
};

export default function RunpodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
