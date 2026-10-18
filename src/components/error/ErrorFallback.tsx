import { AlertTriangle, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { AppError } from "@/interfaces/app-error.interface"

type Props = {
  error: AppError
  onReset: () => void
}

export default function ErrorFallback({ error, onReset }: Props) {
  const isDev = import.meta.env.DEV

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-background p-6">
      <Card className="max-w-2xl w-full shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-6 w-6" />
            Something went wrong
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* User-friendly message */}
          <p className="text-muted-foreground">
            An unexpected error occurred. Please try again.
          </p>

          {/* Structured error info (DEV only) */}
          {isDev && (
            <div className="rounded-md bg-muted p-4 text-sm space-y-2">
              <div>
                <strong>Error:</strong> {error.message}
              </div>

              {error.componentStack && (
                <details>
                  <summary className="cursor-pointer font-medium">
                    Component Stack
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap">
                    {error.componentStack}
                  </pre>
                </details>
              )}

              {error.stack && (
                <details>
                  <summary className="cursor-pointer font-medium">
                    Stack Trace
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap">
                    {error.stack}
                  </pre>
                </details>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button onClick={onReset} variant="default">
              <RefreshCcw className="mr-2 h-4 w-4" />
              Try again
            </Button>

            <Button
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Reload page
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
