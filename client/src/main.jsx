import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { appStore } from "../app/store"
import { Toaster } from "@/components/ui/sonner";
import { useLoadUserQuery } from '../../client/features/api/authApi'
import {  Loader2 } from 'lucide-react'
import { ThemeProvider } from 'next-themes'


const Custom = ({ children }) => {
  const { isLoading } = useLoadUserQuery();

  return (
    <>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
          <div className="flex items-center space-x-3">
            <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
            <p className="text-2xl font-semibold text-gray-700 dark:text-gray-300 animate-pulse">
              Loading, please wait...
            </p>
          </div>
        </div>
      ) : (
        <>{children}</>
      )}
    </>
  );
};


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={appStore}>
      <ThemeProvider>
        <Custom>
          <App />
        </Custom>
        <Toaster />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);

