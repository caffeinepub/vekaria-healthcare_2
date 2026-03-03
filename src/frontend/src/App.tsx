import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import AboutUsPage from "@/pages/AboutUsPage";
import CareerPage from "@/pages/CareerPage";
import CollaborationsPage from "@/pages/CollaborationsPage";
import ContactUsPage from "@/pages/ContactUsPage";
import HomePage from "@/pages/HomePage";
import MacularDensitometerPage from "@/pages/MacularDensitometerPage";
import MedicinePage from "@/pages/MedicinePage";
import PandemicTaskForcePage from "@/pages/PandemicTaskForcePage";
import ResearchDevelopmentPage from "@/pages/ResearchDevelopmentPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const aboutUsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/company/about-us",
  component: AboutUsPage,
});

const macularRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/macular-densitometer",
  component: MacularDensitometerPage,
});

const medicineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/medicine",
  component: MedicinePage,
});

const rdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/research-development",
  component: ResearchDevelopmentPage,
});

const pandemicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/the-pandemic-task-force-for-covid-19",
  component: PandemicTaskForcePage,
});

const collaborationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/collaborations",
  component: CollaborationsPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact-us",
  component: ContactUsPage,
});

const careerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/career",
  component: CareerPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutUsRoute,
  macularRoute,
  medicineRoute,
  rdRoute,
  pandemicRoute,
  collaborationsRoute,
  contactRoute,
  careerRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
