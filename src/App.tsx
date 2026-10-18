import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeProvider'
import AppRoutes from './routes/AppRoutes'

function App() {

  return (
    <div className='w-full'>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </div>
  )
}

export default App
