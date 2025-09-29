import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import AddBook from "./pages/AddBook";
import LibraryHome from "./pages/LibraryHome";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import ViewBooks from "./pages/ViewBooks";
import UpdateBooks from "./pages/UpdateBooks";
import BookIssue from "./pages/BookIssue";
import BookReturn from "./pages/BookReturn";
import BookHistory from "./pages/BookHistory";
import UpdateStudent from "./pages/UpdateStudent";
import StudentDetails from "./pages/StudentDetails";
import LibrarySetting from "./components/LibrarySetting";
import AdminRegister from "./Authentication/Register";
import Login from "./pages/LogIn";
import CustomCursor from "./components/CustomCursor";
import ProtectedLayout from "./components/ProtectedRoute";
import About from "./pages/LibraryAbout";

function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<AdminRegister />} />

        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<LibraryHome />} />
          <Route path="/viewstudent" element={<ViewStudents />} />
          <Route path="/addstudent" element={<AddStudent />} />
          <Route path="/updatestudent/:rollNo" element={<UpdateStudent />} />
          <Route path="/studentdetails/:rollNo" element={<StudentDetails />} />

          <Route path="/addbook" element={<AddBook />} />
          <Route path="/viewbook" element={<ViewBooks />} />
          <Route path="/updatebooks/:BookId" element={<UpdateBooks />} />

          <Route path="/bookissue" element={<BookIssue />} />
          <Route path="/bookreturn" element={<BookReturn />} />
          <Route path="/bookhistory" element={<BookHistory />} />

          <Route path="/LibrarySetting" element={<LibrarySetting />} />
          <Route path="/LibraryAbout" element={<About />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
