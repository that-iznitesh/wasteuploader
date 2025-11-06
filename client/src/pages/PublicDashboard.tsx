import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WasteReportForm from "@/components/WasteReportForm";
import MockMap from "@/components/MockMap";
import EventCard from "@/components/EventCard";
import ReportsTable from "@/components/ReportsTable";
import ImpactDashboard from "@/components/ImpactDashboard";
import Leaderboard from "@/components/Leaderboard";
import EcoWallet from "@/components/EcoWallet";
import { mockWasteReports, mockCleanupEvents, mockLeaderboard, mockTransactions } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

export default function PublicDashboard() {
  const { toast } = useToast();
  const [reports] = useState(mockWasteReports);

  const mapPins = reports.map(r => ({
    id: r.id,
    lat: 0,
    lng: 0,
    type: r.type,
    status: r.status
  }));

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Public Dashboard</h1>
            <p className="text-muted-foreground">Report waste, join cleanups, and track your impact</p>
          </div>
        </div>

        <Tabs defaultValue="report" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="report">Report</TabsTrigger>
            <TabsTrigger value="map">Map</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="my-reports">My Reports</TabsTrigger>
            <TabsTrigger value="impact">Impact</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
          </TabsList>

          <TabsContent value="report" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <WasteReportForm
                onSubmit={(data) => {
                  console.log("Report submitted:", data);
                  toast({
                    title: "Report Submitted!",
                    description: "+10 Green Credits earned",
                  });
                }}
              />
              <Leaderboard entries={mockLeaderboard} />
            </div>
          </TabsContent>

          <TabsContent value="map">
            <MockMap pins={mapPins} height="600px" />
          </TabsContent>

          <TabsContent value="events">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCleanupEvents.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  location={event.location}
                  date={event.date}
                  participants={event.participants}
                  image={event.image}
                  onJoin={() => {
                    toast({
                      title: "Event Joined!",
                      description: `You've joined ${event.title}`,
                    });
                  }}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="my-reports">
            <ReportsTable reports={reports} />
          </TabsContent>

          <TabsContent value="impact">
            <ImpactDashboard />
          </TabsContent>

          <TabsContent value="wallet">
            <EcoWallet
              credits={850}
              transactions={mockTransactions}
              onRedeem={() => {
                toast({
                  title: "Redemption Available!",
                  description: "Choose your reward from available options",
                });
              }}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
