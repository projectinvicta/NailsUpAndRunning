import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Tool } from "../data/mockTools";
import { ToolCard } from "./ToolCard";
import { MiniMap } from "./MiniMap";

interface SearchResultsPageProps {
  tools: Tool[];
  onBack: () => void;
  onSelectTool: (tool: Tool) => void;
}

export function SearchResultsPage({ tools, onBack, onSelectTool }: SearchResultsPageProps) {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  const handleToolClick = (tool: Tool) => {
    setSelectedTool(tool);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold">Search Results</h1>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-4 p-4">
        {/* Tool List */}
        <div className="lg:col-span-2 overflow-y-auto">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              {tools.length} {tools.length === 1 ? "tool" : "tools"} available
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onClick={() => handleToolClick(tool)}
              />
            ))}
          </div>

          {tools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No tools found matching your criteria</p>
              <p className="text-gray-500 text-sm mt-2">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>

        {/* Selected Tool Details with Mini Map */}
        <div className="lg:col-span-1">
          {selectedTool ? (
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
              <h3 className="font-semibold text-lg mb-3">Tool Location</h3>
              
              <MiniMap
                toolLat={selectedTool.location.lat}
                toolLng={selectedTool.location.lng}
              />

              <div className="mt-4 space-y-2">
                <h4 className="font-medium">{selectedTool.name}</h4>
                <p className="text-sm text-gray-600">{selectedTool.location.address}</p>
                <p className="text-xs text-gray-500">
                  Distance from your location will be calculated
                </p>

                <button
                  onClick={() => onSelectTool(selectedTool)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors mt-4"
                >
                  Select This Tool
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-4 h-64 flex items-center justify-center">
              <p className="text-gray-500 text-center">
                Click on a tool card to see its location on the map
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
