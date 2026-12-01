import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./lib/auth";
import SignIn from "./pages/SignIn";
import Timetable from "./pages/Timetable";
import ClassPage from "./pages/ClassPage";
import MyBookings from "./pages/MyBookings";
import OwnerClasses from "./pages/OwnerClasses";
import OwnerReport from "./pages/OwnerReport";
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<Timetable />} />
          <Route path="/class/:id" element={<ClassPage />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner/classes" element={<OwnerClasses />} />
          <Route path="/owner/report" element={<OwnerReport />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
