import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award } from "lucide-react";

export function UserStatsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-[hsl(var(--gold))]" />
            <span className="font-medium">Rank</span>
          </div>
          <span className="text-2xl font-bold">#247</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Debates Won</span>
          <span className="font-semibold">12</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total Debates</span>
          <span className="font-semibold">25</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Win Rate</span>
          <span className="font-semibold text-green-500">48%</span>
        </div>
        <div className="pt-2 border-t">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Reputation Score</span>
            <span className="font-bold text-primary">847</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: "84.7%" }} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RecentBadgesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Recent Badges</span>
          <Award className="h-5 w-5 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <BadgeItem icon={Trophy} color="gold" title="Political Strategist" desc="Won 5 political debates" />
          <BadgeItem icon={Award} color="bronze" title="Logic Master" desc="High AI logic scores" />
          <Button variant="outline" size="sm" className="w-full mt-4">
            View All Badges
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Small helper for internal duplication
function BadgeItem({ icon: Icon, color, title, desc }: any) {
  return (
    <div className="flex items-center space-x-3">
      <div className={`h-12 w-12 rounded-full bg-[hsl(var(--${color}))]/10 flex items-center justify-center`}>
        <Icon className={`h-6 w-6 text-[hsl(var(--${color}))]`} />
      </div>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}