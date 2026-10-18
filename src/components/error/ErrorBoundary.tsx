import React from "react"
import ErrorFallback from "./ErrorFallback"
import type { AppError } from "@/interfaces/app-error.interface"

type Props = {
  children: React.ReactNode
}

type State = {
  hasError: boolean
  error: AppError | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
    error: null,
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack,
        // Initialize componentStack as null here to match AppError shape
        componentStack: undefined as string | undefined, 
      },
    }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Fix: Explicitly return Pick<State, 'error'> or null
    this.setState((prev): Pick<State, "error"> | null => {
      // Guard clause: If for some reason error is null, don't update
      if (!prev.error) {
        return null
      }

      return {
        error: {
          ...prev.error,
          componentStack: info.componentStack as string,
        },
      }
    })

    // 🔥 future: send to Sentry / backend
    console.error("ErrorBoundary caught:", error, info)
  }

  reset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <ErrorFallback
          error={this.state.error}
          onReset={this.reset}
        />
      )
    }

    return this.props.children
  }
}