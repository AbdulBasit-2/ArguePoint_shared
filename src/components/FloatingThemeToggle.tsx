import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/context/ThemeProvider"

export default function FloatingThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="icon"
        className={`rounded-full shadow-lg ${theme === "dark" ? "bg-gray-800 hover:bg-gray-700 border border-gray-600" : "bg-white hover:bg-gray-300 border border-gray-300"}`}
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? (
          <Sun className="text-amber-500 h-5 w-5" />
        ) : (
          <Moon className="text-slate-700 h-5 w-5" />
        )}
      </Button>
    </div>
  )
}
