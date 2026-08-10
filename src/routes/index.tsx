import { createFileRoute } from "@tanstack/react-router";
import { Footer, Header, Sidebar } from "@/components/medisphere/Shell";
import { DigitalTwin, HospitalMap, NetworkOverview } from "@/components/medisphere/Overview";
import {
  AiRecommendation,
  EmergencyTimeline,
  HealthScores,
  ResourceFlow,
} from "@/components/medisphere/AiFlow";
import {
  DisasterSimulator,
  ExplainableAI,
  Prediction,
  RegionalAnalytics,
  ResourceBalancing,
} from "@/components/medisphere/Insights";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediSphere — AI Hospital Resource Command Center" },
      {
        name: "description",
        content:
          "MediSphere is an AI-powered multi-hospital resource optimization control room: live capacity, patient redirection, disaster simulation and predictive analytics.",
      },
      { property: "og:title", content: "MediSphere — AI Hospital Resource Command Center" },
      {
        property: "og:description",
        content:
          "Live multi-hospital capacity, AI patient redirection, disaster simulation and 72-hour occupancy forecasting.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediSphere,
});

function MediSphere() {
  return (
    <div className="min-h-screen p-4">
      <div className="mx-auto flex max-w-[1600px] gap-4">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col gap-8">
          <Header />
          <NetworkOverview />
          <HospitalMap />
          <DigitalTwin />
          <AiRecommendation />
          <ResourceFlow />
          <div className="grid gap-8 xl:grid-cols-2">
            <EmergencyTimeline />
            <ExplainableAI />
          </div>
          <HealthScores />
          <Prediction />
          <DisasterSimulator />
          <RegionalAnalytics />
          <ResourceBalancing />
          <Footer />
        </main>
      </div>
    </div>
  );
}
