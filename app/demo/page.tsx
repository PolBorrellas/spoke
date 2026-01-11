"use client";

import { useState } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { demoPage } from "@/lib/data/demo-page";

export default function DemoPage() {
  const [selectedSectionId, setSelectedSectionId] = useState<string | undefined>();
  const [page] = useState(demoPage);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Spoke Editor Demo</h1>
          <p className="text-sm text-gray-500">
            {selectedSectionId ? `Selected: ${selectedSectionId}` : "Click a section to select it"}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-gray-200 rounded-md text-sm">
            Preview
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm">
            Publish
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Left sidebar - will be chat rail */}
        <div className="w-80 bg-white border-r p-6 h-screen overflow-y-auto">
          <h2 className="text-lg font-bold mb-4">Chat Rail</h2>
          <div className="text-sm text-gray-600 space-y-2">
            <p>💬 This is where the AI chat will go</p>
            <p>🎨 You'll be able to ask the AI to:</p>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>Add sections</li>
              <li>Edit content</li>
              <li>Change colors</li>
              <li>Modify layouts</li>
            </ul>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto">
          <Canvas
            page={page}
            selectedSectionId={selectedSectionId}
            onSectionClick={setSelectedSectionId}
            onCTAClick={(cta) => console.log("CTA clicked:", cta)}
          />
        </div>
      </div>
    </div>
  );
}
