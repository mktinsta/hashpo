import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminPanel from "./pages/AdminPanel";
import VideoPlayer from "./pages/VideoPlayer";
import AdminDashboard from "./pages/AdminDashboard";
import UserProfile from "./pages/UserProfile";
import ShareBaskets from "./pages/ShareBaskets";
import Jackpots from "./pages/Jackpots";
import Awards from "./pages/Awards";
import Rankings from "./pages/Rankings";
import ContentModeration from "./pages/ContentModeration";
import BlockchainTransactions from "./pages/BlockchainTransactions";
import Trading from "./pages/Trading";
import CreatorOnboarding from "./pages/CreatorOnboarding";
import CreatorProfile from "./pages/CreatorProfile";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import CommentsSection from "./components/CommentsSection";
import AIAssistant from "./components/AIAssistant";
import UserChannel from "./pages/UserChannel";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
         <Route path={"/video/:videoId"} component={VideoPlayer} />
      <Route path={"/p/:username"} component={UserChannel} />
      <Route path={"/u/:username"} component={UserChannel} />
      <Route path={"/profile/:userId"} component={UserProfile} />
      <Route path={"/baskets"} component={ShareBaskets} />
      <Route path={"/jackpots"} component={Jackpots} />
      <Route path={"/awards"} component={Awards} />
      <Route path={"/rankings"} component={Rankings} />
      <Route path={"/moderation"} component={ContentModeration} />
      <Route path={"/transactions"} component={BlockchainTransactions} />
      <Route path={"/trading"} component={Trading} />
      <Route path={"/onboarding"} component={CreatorOnboarding} />
      <Route path={"/creator/:creatorId"} component={CreatorProfile} />
      <Route path={"/analytics"} component={AnalyticsDashboard} />
      <Route path={"/admin"} component={AdminPanel} />
      <Route path={"/admin/dashboard"} component={AdminDashboard} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
          <AIAssistant />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
