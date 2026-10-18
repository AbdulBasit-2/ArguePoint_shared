import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Users } from "lucide-react";
import { trendingTopics } from "@/data/dashboardData";


export default function TrendingTopicsSection() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Flame className="h-5 w-5 text-orange-500" />
          <h3 className="text-lg font-semibold">Trending Topics</h3>
        </div>
        <Button variant="ghost" size="sm">View All</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trendingTopics?.map((topic) => (
          <Card key={topic.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={topic.image}
                alt={topic.title}
                className="object-cover w-full h-full"
              />
              <div className="absolute top-2 right-2">
                <Badge>{topic.category}</Badge>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="line-clamp-2">{topic.title}</CardTitle>
              <CardDescription className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{topic.participants} participants</span>
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}