import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Scale, GraduationCap, Brain, BookOpen, Check } from "lucide-react";
import type { IRegisterFormData } from "@/pages/public/RegisterPage";

interface FieldSelectionProps {
  onNext: () => void;
  onBack: () => void;
  data: IRegisterFormData;
  updateData: (fields: Partial<IRegisterFormData>) => void;
}

const fields = [
  { id: "politics", name: "Politics", icon: Scale, color: "text-blue-500" },
  { id: "law", name: "Law", icon: BookOpen, color: "text-amber-600 dark:text-amber-400" },
  { id: "ai-ethics", name: "AI Ethics", icon: Brain, color: "text-cyan-600 dark:text-cyan-400" },
  { id: "education", name: "Education", icon: GraduationCap, color: "text-green-500" },
];

export function FieldSelection({ onNext, onBack, data, updateData }: FieldSelectionProps) {

  const toggleField = (fieldId: string) => {
    const current = data.selectedFields;
    const next = current.includes(fieldId)
      ? current.filter(id => id !== fieldId)
      : [...current, fieldId];

    updateData({ selectedFields: next });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4">
      <Card className="w-full max-w-3xl">
        <CardHeader className="text-center">
          <div className="mb-2">
            <Badge variant="secondary">Step 2 of 3</Badge>
          </div>
          <CardTitle className="text-3xl">Choose Your Fields of Interest</CardTitle>
          <CardDescription className="mt-2">
            Select the topics you're passionate about debating. You can choose multiple fields.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => {
              const Icon = field.icon;
              const isSelected = data.selectedFields.includes(field.id); // Check parent data
              return (
                <button
                  key={field.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleField(field.id)}
                  className={`relative p-6 rounded-lg border-2 transition-all text-left bg-card text-card-foreground hover:shadow-md ${isSelected
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border hover:border-primary/50"
                    }`}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3">
                      <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>
                  )}
                  <div className="flex items-start space-x-4">
                    <div className={`mt-1 ${field.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{field.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Engage in debates about {field.name.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        

           <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={onBack}>Back</Button>
              <Button
                onClick={onNext}
                disabled={data.selectedFields.length === 0}
              >
                Continue
              </Button>
            </div>
         
        </CardContent>
      </Card>
    </div>
  );
}
