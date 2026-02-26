import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, Upload, Settings, Zap, CheckCircle } from "lucide-react";

type OnboardingStep = "welcome" | "upload" | "paywall" | "token" | "success";

export default function CreatorOnboarding() {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [selectedPaywall, setSelectedPaywall] = useState<"embed" | "native" | "free">("embed");
  const [tokenName, setTokenName] = useState("");

  const steps: { id: OnboardingStep; label: string; icon: React.ReactNode }[] = [
    { id: "welcome", label: "Welcome", icon: "🎬" },
    { id: "upload", label: "Upload", icon: <Upload className="w-4 h-4" /> },
    { id: "paywall", label: "Paywall", icon: <Settings className="w-4 h-4" /> },
    { id: "token", label: "Token", icon: <Zap className="w-4 h-4" /> },
    { id: "success", label: "Success", icon: <CheckCircle className="w-4 h-4" /> },
  ];

  const stepIndex = steps.findIndex((s) => s.id === currentStep);
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    const nextSteps: Record<OnboardingStep, OnboardingStep> = {
      welcome: "upload",
      upload: "paywall",
      paywall: "token",
      token: "success",
      success: "success",
    };
    setCurrentStep(nextSteps[currentStep]);
  };

  const handleBack = () => {
    const prevSteps: Record<OnboardingStep, OnboardingStep> = {
      welcome: "welcome",
      upload: "welcome",
      paywall: "upload",
      token: "paywall",
      success: "token",
    };
    setCurrentStep(prevSteps[currentStep]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Your First Video</h1>
          <p className="text-slate-400">Get started in just 5 minutes</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className={`flex flex-col items-center cursor-pointer ${
                  idx <= stepIndex ? "opacity-100" : "opacity-50"
                }`}
                onClick={() => idx <= stepIndex && setCurrentStep(step.id)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    idx < stepIndex
                      ? "bg-green-500"
                      : idx === stepIndex
                      ? "bg-blue-500"
                      : "bg-slate-600"
                  }`}
                >
                  {idx < stepIndex ? <CheckCircle className="w-5 h-5" /> : step.icon}
                </div>
                <span className="text-xs text-slate-400">{step.label}</span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Content */}
        <Card className="bg-slate-800 border-slate-700 p-8">
          {currentStep === "welcome" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Welcome to HASHPO!</h2>
                <p className="text-slate-300 mb-4">
                  You're about to launch your first video and create your own token. Here's what you'll do:
                </p>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Upload your video to Bunny.net CDN</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Choose your paywall model (free, embed, or native)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Launch your ERC-20 token (70% yours, 30% platform)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Go live and start earning!</span>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-300 text-sm">
                  💡 Tip: Videos with paywalls earn 2-3x more than free videos. Consider starting with a paywall!
                </p>
              </div>
            </div>
          )}

          {currentStep === "upload" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Upload Your Video</h2>
                <p className="text-slate-300 mb-4">
                  Upload your video file. We support MP4, WebM, and more (max 2GB).
                </p>
              </div>

              <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-blue-500 transition">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-300 mb-2">Drag and drop your video here</p>
                <p className="text-slate-500 text-sm mb-4">or</p>
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  id="video-upload"
                  onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                />
                <label htmlFor="video-upload">
                  <Button className="bg-blue-600 hover:bg-blue-700 cursor-pointer">
                    Choose File
                  </Button>
                </label>
              </div>

              {videoFile && (
                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <p className="text-green-300">
                    ✓ Selected: <span className="font-semibold">{videoFile.name}</span>
                  </p>
                  <p className="text-green-300 text-sm">
                    Size: {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              )}
            </div>
          )}

          {currentStep === "paywall" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Choose Your Paywall</h2>
                <p className="text-slate-300 mb-6">
                  Select how you want to monetize your video. You can change this later.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: "free",
                    name: "Free",
                    price: "$0",
                    revenue: "You: 100%",
                    desc: "No paywall. Monetize with boosts and ads.",
                  },
                  {
                    id: "embed",
                    name: "Embed Paywall",
                    price: "$5.99/year",
                    revenue: "You: 65%",
                    desc: "Embedded player with paywall. Lowest friction.",
                  },
                  {
                    id: "native",
                    name: "Native Paywall",
                    price: "$29.90/year",
                    revenue: "You: 70%",
                    desc: "Native Bunny paywall. Best conversion.",
                  },
                ].map((option) => (
                  <div
                    key={option.id}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition ${
                      selectedPaywall === option.id
                        ? "border-blue-500 bg-blue-900/20"
                        : "border-slate-600 hover:border-slate-500"
                    }`}
                    onClick={() => setSelectedPaywall(option.id as any)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-white font-semibold">{option.name}</h3>
                        <p className="text-slate-400 text-sm">{option.desc}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">{option.price}</p>
                        <p className="text-green-400 text-sm">{option.revenue}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === "token" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Launch Your Token</h2>
                <p className="text-slate-300 mb-6">
                  Your ERC-20 token will be deployed to Polygon. You keep 70%, platform gets 30%.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-300 mb-2">Token Name</label>
                  <input
                    type="text"
                    placeholder="e.g., My Awesome Video Token"
                    value={tokenName}
                    onChange={(e) => setTokenName(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500"
                  />
                </div>

                <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Supply:</span>
                    <span className="text-white font-semibold">1,000,000 tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Your Share (70%):</span>
                    <span className="text-green-400 font-semibold">700,000 tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Platform (30%):</span>
                    <span className="text-blue-400 font-semibold">300,000 tokens</span>
                  </div>
                </div>

                <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-300 text-sm">
                    💡 Deployment cost: ~$5-10 in MATIC. You'll need some MATIC in your wallet.
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === "success" && (
            <div className="space-y-6 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">You're All Set!</h2>
                <p className="text-slate-300 mb-6">
                  Your video is now live and your token is deployed. Here's what's next:
                </p>
              </div>

              <div className="space-y-3">
                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <p className="text-green-300 font-semibold mb-1">Video Link</p>
                  <p className="text-slate-300 text-sm break-all">hashpo.app/video/12345</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-300 font-semibold mb-1">Token Contract</p>
                  <p className="text-slate-300 text-sm break-all">0x1234...5678</p>
                </div>
              </div>

              <div className="space-y-2">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  View Your Video
                </Button>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" variant="outline">
                  Share on Twitter
                </Button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
            <Button
              onClick={handleBack}
              variant="outline"
              disabled={currentStep === "welcome"}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentStep === "success" || (currentStep === "upload" && !videoFile)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {currentStep === "success" ? "Done" : "Next"}
              {currentStep !== "success" && <ChevronRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
