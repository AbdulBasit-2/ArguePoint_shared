import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { MessageSquareDashed, ArrowLeft, Home } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const {isAuthenticated} = useAuth()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 text-center">
      
      {/* Visual Icon with subtle animation */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
        <div className="relative bg-card p-6 rounded-full shadow-lg border border-border">
          <MessageSquareDashed className="h-16 w-16 text-muted-foreground/50" />
        </div>
      </div>

      {/* Main Typography */}
      <h1 className="text-9xl font-black text-primary/10 select-none">
        404
      </h1>
      
      <div className="space-y-2 -mt-12 relative z-10">
        <h2 className="text-3xl font-bold tracking-tight">
          This argument holds no water
        </h2>
        <p className="text-muted-foreground max-w-100 mx-auto">
          We couldn't find the page you were looking for. It might have been deleted, moved, or never existed in the first place.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button 
          variant="outline" 
          size="lg" 
          onClick={() => navigate(-1)}
          className="min-w-35"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Button>

        <Button 
          asChild 
          size="lg" 
          className="min-w-35"
        > 
        {/* on click navigate to home page check if user is authenticated then navigate to dashboard else navigate to home */}
          <Link to={isAuthenticated?"/dashboard":"/"}>
            <Home className="mr-2 h-4 w-4" />
            Home
          </Link>
        </Button>
      </div>

      {/* Footer / Copyright */}
      <div className="absolute bottom-8 text-xs text-muted-foreground/40">
        Error Code: 404 • ArguePoint System
      </div>
    </div>
  );
}