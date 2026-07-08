import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import { Layout } from "@/components/layout/Layout";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ManagedSecurity from "@/pages/ManagedSecurity";
import SpecialisedServices from "@/pages/SpecialisedServices";
import Certifications from "@/pages/Certifications";
import Grc from "@/pages/Grc";
import AssessmentSolutions from "@/pages/AssessmentSolutions";
import Industries from "@/pages/Industries";
import SuccessStory from "@/pages/SuccessStory";
import Research from "@/pages/Research";
import Careers from "@/pages/Careers";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";

import AdminLogin from "@/pages/admin/AdminLogin";
import { AdminLayout } from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminLeads from "@/pages/admin/AdminLeads";
import AdminApplications from "@/pages/admin/AdminApplications";
import AdminSubscribers from "@/pages/admin/AdminSubscribers";
import AdminBlog from "@/pages/admin/AdminBlog";
import AdminResearch from "@/pages/admin/AdminResearch";

const Site = ({ children }) => <Layout>{children}</Layout>;

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public site */}
          <Route path="/" element={<Site><Home /></Site>} />
          <Route path="/products" element={<Site><Products /></Site>} />
          <Route path="/managed-security" element={<Site><ManagedSecurity /></Site>} />
          <Route path="/specialised-services" element={<Site><SpecialisedServices /></Site>} />
          <Route path="/certifications" element={<Site><Certifications /></Site>} />
          <Route path="/grc" element={<Site><Grc /></Site>} />
          <Route path="/assessment-solutions" element={<Site><AssessmentSolutions /></Site>} />
          <Route path="/industries" element={<Site><Industries /></Site>} />
          <Route path="/success-story" element={<Site><SuccessStory /></Site>} />
          <Route path="/research" element={<Site><Research /></Site>} />
          <Route path="/careers" element={<Site><Careers /></Site>} />
          <Route path="/blog" element={<Site><Blog /></Site>} />
          <Route path="/blog/:slug" element={<Site><BlogPost /></Site>} />
          <Route path="/contact" element={<Site><Contact /></Site>} />
          <Route path="/legal/:doc" element={<Site><Legal /></Site>} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="subscribers" element={<AdminSubscribers />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="research" element={<AdminResearch />} />
          </Route>
        </Routes>
        <Toaster position="top-right" theme="dark" richColors />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
