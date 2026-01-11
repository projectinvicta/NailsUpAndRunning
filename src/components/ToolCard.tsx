import { MapPin } from "lucide-react";
import { Tool } from "../data/mockTools";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ToolCardProps {
  tool: Tool;
  onClick: () => void;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="relative h-48 bg-gray-200">
        <ImageWithFallback
          src={tool.image}
          alt={tool.name}
          className="w-full h-full object-cover"
        />
        {tool.available && (
          <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            Available
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{tool.name}</h3>
        <p className="text-sm text-gray-600 mb-2 capitalize">
          {tool.category.replace("-", " ")}
        </p>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin size={16} className="mr-1" />
          <span className="truncate">{tool.location.address}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-blue-600">
              ${tool.pricePerDay}
            </span>
            <span className="text-sm text-gray-600">/day</span>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Rent Now
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-2">Owner: {tool.owner}</p>
      </div>
    </div>
  );
}
