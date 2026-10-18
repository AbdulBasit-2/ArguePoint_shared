import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardDescription, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Camera, UserRound, X } from "lucide-react";
import type { IRegisterFormData } from "@/pages/public/RegisterPage";
import { Label } from "../ui/label";

const topicNames: Record<string, string> = {
  politics: "Politics",
  law: "Law",
  "ai-ethics": "AI Ethics",
  education: "Education",
};

interface ProfileSetupProps {
  onComplete: () => void;
  onBack: () => void;

  data: IRegisterFormData;
  updateData: (fields: Partial<IRegisterFormData>) => void;
}

export function ProfileSetup({ onComplete, onBack, data, updateData }: ProfileSetupProps) {
  const [currentTag, setCurrentTag] = useState("");

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateData({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const addTag = () => {
    if (currentTag.trim() && !data.expertiseTags.includes(currentTag.trim())) {
      updateData({ expertiseTags: [...data.expertiseTags, currentTag.trim()] });
      setCurrentTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    // Filter the array from props (data.expertiseTags)
    const newTags = data.expertiseTags.filter(t => t !== tagToRemove);

    // Send the new array back to the parent
    updateData({ expertiseTags: newTags });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <Card className="mx-auto w-full max-w-3xl gap-0 overflow-hidden border-slate-200 shadow-lg dark:border-slate-800">
      <div className="bg-linear-to-r from-blue-700 to-teal-600 px-6 py-7 text-white sm:px-8">
        <Badge className="mb-3 border-white/20 bg-white/15 text-white hover:bg-white/15">
          Step 3 of 3
        </Badge>
        <CardTitle className="text-2xl font-bold sm:text-3xl">Set up your debater profile</CardTitle>
        <CardDescription className="mt-2 max-w-xl text-blue-50">
          Add a few details so the community knows who's joining the conversation.
        </CardDescription>
      </div>
      <CardContent className="space-y-7 px-6 py-7 sm:px-8">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/40 p-4 sm:flex-row sm:items-center">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-background bg-muted flex items-center justify-center">
            {data.avatar ? (
              <img src={data.avatar} alt="Profile preview" className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-9 w-9 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-foreground">Profile photo</p>
            <p className="mt-1 text-sm text-muted-foreground">A clear photo helps others recognize you.</p>
          </div>
          <Label htmlFor="avatar-upload" className="shrink-0">
            <Button type="button" variant="outline" asChild>
              <span className="cursor-pointer">
                <Camera className="h-4 w-4" />
                Choose photo
              </span>
            </Button>
          </Label>
          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleAvatarUpload}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullname">Full name</Label>
            <Input
              id="fullname"
              autoComplete="name"
              value={data.fullName}
              onChange={e => updateData({ fullName: e.target.value })}
              placeholder="Enter your full name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              autoComplete="username"
              value={data.username}
              onChange={e => updateData({ username: e.target.value })}
              placeholder="Choose a username"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">About you</Label>
          <textarea
            id="bio"
            rows={3}
            placeholder="What brings you to ArguePoint?"
            className="flex w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={data.bio}
            onChange={e => updateData({ bio: e.target.value })}
          />
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-foreground">Your debate interests</p>
            <p className="mt-1 text-sm text-muted-foreground">You can change these any time.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.selectedFields.map(field => (
              <Badge key={field} variant="secondary" className="border border-border px-3 py-1">
                {topicNames[field] ?? field}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="expertise">Expertise tags <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <div className="flex gap-2">
            <Input
              id="expertise"
              type="text"
              placeholder="e.g. Public policy, civil rights"
              value={currentTag}
              onChange={e => setCurrentTag(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <Button type="button" variant="outline" onClick={addTag}>Add</Button>
          </div>
          {data.expertiseTags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {data.expertiseTags.map(tag => (
                <Badge key={tag} variant="secondary" className="gap-1.5 pl-3 pr-1">
                  {tag}
                  <button
                    type="button"
                    aria-label={`Remove ${tag}`}
                    onClick={() => removeTag(tag)}
                    className="rounded-full p-0.5 hover:bg-secondary-foreground/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-between border-t border-border pt-5">
          <Button type="button" variant="outline" onClick={onBack}>Back</Button>
          <Button type="button" onClick={onComplete}>Complete setup</Button>
        </div>
      </CardContent>
    </Card>
  );
}
