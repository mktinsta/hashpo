import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Clock, Shield } from "lucide-react";

interface DetectionReport {
  id: string;
  videoId: string;
  videoTitle: string;
  detectionType: "copyright" | "piracy" | "unauthorized";
  confidence: number;
  source: string;
  status: "pending" | "verified" | "resolved" | "false-positive";
  detectedAt: Date;
  resolvedAt?: Date;
  notes?: string;
}

interface PiratariaDetectionProps {
  onReportVideo?: (videoId: string, type: string) => void;
  onResolveReport?: (reportId: string, resolution: string) => void;
}

export default function PiratariaDetection({
  onReportVideo,
  onResolveReport,
}: PiratariaDetectionProps) {
  const [reports, setReports] = useState<DetectionReport[]>([
    {
      id: "1",
      videoId: "vid-123",
      videoTitle: "Leaked Movie Clip",
      detectionType: "copyright",
      confidence: 95,
      source: "Google Vision API",
      status: "verified",
      detectedAt: new Date(Date.now() - 86400000),
      resolvedAt: new Date(Date.now() - 43200000),
      notes: "Video removed - copyright violation confirmed",
    },
    {
      id: "2",
      videoId: "vid-456",
      videoTitle: "Suspicious Content",
      detectionType: "piracy",
      confidence: 78,
      source: "AWS Rekognition",
      status: "pending",
      detectedAt: new Date(Date.now() - 3600000),
    },
  ]);

  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [resolution, setResolution] = useState("");

  const handleResolveReport = (reportId: string) => {
    if (!resolution) return;

    setReports(
      reports.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: "resolved" as const,
              resolvedAt: new Date(),
              notes: resolution,
            }
          : r
      )
    );

    onResolveReport?.(reportId, resolution);
    setSelectedReport(null);
    setResolution("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-red-600/20 text-red-400 border-red-600/30";
      case "pending":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30";
      case "resolved":
        return "bg-green-600/20 text-green-400 border-green-600/30";
      case "false-positive":
        return "bg-blue-600/20 text-blue-400 border-blue-600/30";
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <AlertTriangle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "resolved":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-500" />
          Pirataria Detection
        </h3>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-3 bg-slate-700 border-slate-600">
            <p className="text-gray-400 text-xs mb-1">Total Reports</p>
            <p className="text-2xl font-bold text-white">{reports.length}</p>
          </Card>
          <Card className="p-3 bg-slate-700 border-slate-600">
            <p className="text-gray-400 text-xs mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-400">
              {reports.filter((r) => r.status === "pending").length}
            </p>
          </Card>
          <Card className="p-3 bg-slate-700 border-slate-600">
            <p className="text-gray-400 text-xs mb-1">Verified</p>
            <p className="text-2xl font-bold text-red-400">
              {reports.filter((r) => r.status === "verified").length}
            </p>
          </Card>
          <Card className="p-3 bg-slate-700 border-slate-600">
            <p className="text-gray-400 text-xs mb-1">Resolved</p>
            <p className="text-2xl font-bold text-green-400">
              {reports.filter((r) => r.status === "resolved").length}
            </p>
          </Card>
        </div>

        {/* Reports List */}
        <div className="space-y-3">
          {reports.map((report) => (
            <Card key={report.id} className="p-4 bg-slate-700 border-slate-600">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(report.status)}
                    <h4 className="font-bold text-white">{report.videoTitle}</h4>
                    <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-400">Type</p>
                      <p className="text-white capitalize">{report.detectionType}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Confidence</p>
                      <p className="text-white">{report.confidence}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Source</p>
                      <p className="text-white text-xs">{report.source}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Detected</p>
                      <p className="text-white text-xs">
                        {report.detectedAt.toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {report.notes && (
                    <div className="mt-3 p-2 bg-slate-600 rounded">
                      <p className="text-gray-300 text-xs">{report.notes}</p>
                    </div>
                  )}
                </div>

                {report.status === "pending" && (
                  <Button
                    onClick={() => setSelectedReport(report.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm"
                  >
                    Review
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Review Modal */}
      {selectedReport && (
        <Card className="p-6 bg-slate-800 border-slate-700 border-2 border-blue-500">
          <h4 className="text-lg font-bold text-white mb-4">Review Report</h4>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Resolution</label>
              <textarea
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                placeholder="Enter your decision and notes..."
                className="w-full h-24 bg-slate-700 border border-slate-600 text-white rounded p-3 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setSelectedReport(null);
                  setResolution("");
                }}
                variant="outline"
                className="flex-1 border-slate-600 text-white hover:bg-slate-700"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleResolveReport(selectedReport)}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                Resolve
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Info */}
      <Card className="p-4 bg-blue-500/10 border border-blue-500/30">
        <p className="text-blue-300 text-sm">
          🛡️ <strong>Detection APIs:</strong> Google Vision API, AWS Rekognition, and specialized
          pirataria detection services monitor all uploaded videos in real-time.
        </p>
      </Card>
    </div>
  );
}
