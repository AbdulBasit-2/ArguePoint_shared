import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/context/ThemeProvider"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
          <Sun className="text-amber-500 h-5 w-5" />
        ) : (
          <Moon className="text-slate-700 h-5 w-5" />
        )}
    </Button>
  )
}
