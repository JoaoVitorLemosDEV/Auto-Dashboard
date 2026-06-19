import { BrowserRouter } from "react-router-dom"
import DashboardLayout from "@/layouts/DashboardLayout"
import AppRoutes from "@/routes"

export default function App() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <AppRoutes />
      </DashboardLayout>
    </BrowserRouter>
  )
}
