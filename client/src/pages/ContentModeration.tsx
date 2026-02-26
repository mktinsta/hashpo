import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertCircle, Flag, Shield } from "lucide-react";

export default function ContentModeration() {
  const [reportType, setReportType] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const reportReasons = [
    {
      id: "piracy",
      label: "Piracy/Copyright Infringement",
      icon: "🏴‍☠️",
      description: "Video contains pirated or copyrighted content",
    },
    {
      id: "illegal",
      label: "Illegal Content",
      icon: "⚖️",
      description: "Content violates laws or regulations",
    },
    {
      id: "harassment",
      label: "Harassment/Hate Speech",
      icon: "😠",
      description: "Promotes harassment, bullying, or hate speech",
    },
    {
      id: "scam",
      label: "Scam/Fraud",
      icon: "🚨",
      description: "Appears to be a scam or fraudulent scheme",
    },
    {
      id: "misinformation",
      label: "Misinformation",
      icon: "❌",
      description: "Contains false or misleading information",
    },
    {
      id: "other",
      label: "Other",
      icon: "❓",
      description: "Other policy violation",
    },
  ];

  const handleSubmit = () => {
    if (reportType && description) {
      setSubmitted(true);
      setTimeout(() => {
        setReportType("");
        setDescription("");
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <Shield className="w-10 h-10" />
          Content Safety
        </h1>
        <p className="text-red-100">
          Help us keep HASHPO safe. Report violations and suspicious content.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Report Form */}
        <Card className="p-8 bg-slate-800 border-slate-700 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Report Content</h2>

          {/* Video Info */}
          <div className="p-4 bg-slate-700 rounded-lg mb-6">
            <p className="text-gray-400 text-sm mb-1">Video Being Reported</p>
            <p className="text-white font-semibold">Bitcoin Surge: Market Analysis & Trading Tips</p>
            <p className="text-gray-400 text-sm">by Alex Digital</p>
          </div>

          {/* Report Reason */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-4">Reason for Report</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reportReasons.map((reason) => (
                <button
                  key={reason.id}
                  onClick={() => setReportType(reason.id)}
                  className={`p-4 rounded-lg border-2 transition text-left ${
                    reportType === reason.id
                      ? "border-red-500 bg-red-500/10"
                      : "border-slate-600 bg-slate-700 hover:border-slate-500"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{reason.icon}</span>
                    <div>
                      <p className="text-white font-semibold">{reason.label}</p>
                      <p className="text-gray-400 text-sm">{reason.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">
              Additional Details (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide any additional information that might help our moderation team..."
              className="w-full p-4 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              rows={4}
            />
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!reportType || submitted}
            className={`w-full py-6 text-lg font-bold ${
              submitted
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700 disabled:opacity-50"
            } text-white`}
          >
            {submitted ? "✓ Report Submitted" : "Submit Report"}
          </Button>

          <p className="text-gray-400 text-sm mt-4 text-center">
            Your report is confidential and will be reviewed by our moderation team within 24 hours.
          </p>
        </Card>

        {/* Information Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What We Moderate */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              What We Moderate
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Pirated or copyrighted content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Illegal activities or content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Harassment and hate speech</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Scams and fraudulent schemes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Misinformation and false claims</span>
              </li>
            </ul>
          </Card>

          {/* Our Process */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Flag className="w-5 h-5 text-orange-500" />
              Our Moderation Process
            </h3>
            <ol className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">1.</span>
                <span>AI screening for initial assessment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">2.</span>
                <span>Human review for complex cases</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">3.</span>
                <span>Creator notification if needed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">4.</span>
                <span>Appeal option for creators</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">5.</span>
                <span>Action taken within 24-48 hours</span>
              </li>
            </ol>
          </Card>
        </div>

        {/* Appeal Information */}
        <Card className="p-6 bg-slate-800 border-slate-700 mt-6">
          <h3 className="text-lg font-bold text-white mb-4">Appeal a Decision</h3>
          <p className="text-gray-300 mb-4">
            If your content was removed and you believe it was a mistake, you can appeal the decision.
            Our team will review your appeal within 48 hours.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Submit an Appeal
          </Button>
        </Card>
      </div>
    </div>
  );
}
