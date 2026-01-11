"use client";

import { Canvas } from "@/components/canvas/Canvas";
import { demoPage } from "@/lib/data/demo-page";

export default function PreviewPage() {
  return <Canvas page={demoPage} />;
}
