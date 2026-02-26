import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Trash2, Eye } from "lucide-react";

interface AdSpace {
  id: string;
  name: string;
  size: string;
  location: string;
  width: number;
  height: number;
  currentAd?: {
    id: string;
    title: string;
    url: string;
    clicks: number;
    impressions: number;
  };
}

interface AdSpaceManagerProps {
  onUploadAd?: (spaceId: string, file: File) => void;
  onDeleteAd?: (spaceId: string) => void;
}

export default function AdSpaceManager({
  onUploadAd,
  onDeleteAd,
}: AdSpaceManagerProps) {
  const [adSpaces, setAdSpaces] = useState<AdSpace[]>([
    {
      id: "header-728x90",
      name: "Header Banner",
      size: "728x90",
      location: "Top of page",
      width: 728,
      height: 90,
    },
    {
      id: "video-above-970x90",
      name: "Above Video Player",
      size: "970x90",
      location: "Above video",
      width: 970,
      height: 90,
    },
    {
      id: "video-below-970x90",
      name: "Below Video Player",
      size: "970x90",
      location: "Below video",
      width: 970,
      height: 90,
    },
    {
      id: "sidebar-300x250",
      name: "Sidebar Box",
      size: "300x250",
      location: "Right sidebar",
      width: 300,
      height: 250,
    },
    {
      id: "sidebar-300x600",
      name: "Sidebar Tall",
      size: "300x600",
      location: "Right sidebar",
      width: 300,
      height: 600,
    },
    {
      id: "footer-728x90",
      name: "Footer Banner",
      size: "728x90",
      location: "Bottom of page",
      width: 728,
      height: 90,
    },
  ]);

  const [uploadingSpace, setUploadingSpace] = useState<string | null>(null);

  const handleFileUpload = (spaceId: string, file: File) => {
    if (onUploadAd) {
      onUploadAd(spaceId, file);
    }
  };

  const handleDelete = (spaceId: string) => {
    if (onDeleteAd) {
      onDeleteAd(spaceId);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-xl font-bold text-white mb-6">Ad Space Management</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adSpaces.map((space) => (
            <Card
              key={space.id}
              className="p-4 bg-slate-700 border-slate-600 flex flex-col"
            >
              {/* Space Info */}
              <div className="mb-4">
                <h4 className="font-bold text-white mb-1">{space.name}</h4>
                <p className="text-gray-400 text-sm">{space.location}</p>
                <div className="mt-2 flex items-center gap-2">
                  <div
                    className="bg-gray-600 rounded flex items-center justify-center text-gray-400 text-xs"
                    style={{ width: `${Math.min(space.width / 10, 100)}px`, height: "40px" }}
                  >
                    {space.size}
                  </div>
                  <span className="text-gray-400 text-sm">{space.size}px</span>
                </div>
              </div>

              {/* Current Ad */}
              {space.currentAd ? (
                <div className="bg-slate-600 rounded p-3 mb-4">
                  <p className="text-white font-semibold text-sm mb-2">{space.currentAd.title}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                    <div>
                      <p className="text-gray-400">Impressions</p>
                      <p className="text-white font-bold">{space.currentAd.impressions}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Clicks</p>
                      <p className="text-white font-bold">{space.currentAd.clicks}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDelete(space.id)}
                    size="sm"
                    variant="outline"
                    className="w-full border-red-600 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove Ad
                  </Button>
                </div>
              ) : (
                <div className="bg-slate-600 rounded p-4 mb-4 text-center">
                  <p className="text-gray-400 text-sm">No ad currently assigned</p>
                </div>
              )}

              {/* Upload */}
              <label className="w-full cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleFileUpload(space.id, e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />
                <div className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium flex items-center justify-center gap-2 cursor-pointer transition">
                  <Upload className="w-4 h-4" />
                  Upload Ad
                </div>
              </label>
            </Card>
          ))}
        </div>
      </Card>

      {/* Ad Specifications */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h4 className="font-bold text-white mb-4">Ad Specifications</h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <span className="text-green-400 font-bold">✓</span>
            <div>
              <p className="text-white font-semibold">Supported Formats</p>
              <p className="text-gray-400">JPG, PNG, GIF, WebP</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-400 font-bold">✓</span>
            <div>
              <p className="text-white font-semibold">Max File Size</p>
              <p className="text-gray-400">2 MB per ad</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-400 font-bold">✓</span>
            <div>
              <p className="text-white font-semibold">Recommended DPI</p>
              <p className="text-gray-400">72 DPI for web</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-400 font-bold">✓</span>
            <div>
              <p className="text-white font-semibold">Ad Rotation</p>
              <p className="text-gray-400">Automatic rotation every 24 hours</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Analytics */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h4 className="font-bold text-white mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5" />
          Ad Analytics
        </h4>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-slate-700">
            <span className="text-gray-400">Total Impressions (30d)</span>
            <span className="text-white font-bold">1,245,000</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-700">
            <span className="text-gray-400">Total Clicks (30d)</span>
            <span className="text-white font-bold">18,500</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-400">Average CTR</span>
            <span className="text-green-400 font-bold">1.48%</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
