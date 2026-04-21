import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { Layout } from "./components/Layout";
import {
  useIsAdmin,
  useUpdateUserSettings,
  useUserSettings,
} from "./hooks/useBackend";
import { LoginPage } from "./pages/LoginPage";
import { useInvestorModeStore } from "./store/investorModeStore";
import { useLocaleStore } from "./store/localeStore";
import { useThemeStore } from "./store/themeStore";

import { Skeleton } from "@/components/ui/skeleton";
// Lazy page imports
import { Suspense, lazy } from "react";

const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const RevenuePage = lazy(() =>
  import("./pages/RevenuePage").then((m) => ({ default: m.RevenuePage })),
);
const TenantsPage = lazy(() =>
  import("./pages/TenantsPage").then((m) => ({ default: m.TenantsPage })),
);
const PropertiesPage = lazy(() =>
  import("./pages/PropertiesPage").then((m) => ({ default: m.PropertiesPage })),
);
const InvestmentPortalPage = lazy(() =>
  import("./pages/InvestmentPortalPage").then((m) => ({
    default: m.InvestmentPortalPage,
  })),
);
const InvestmentDetailPage = lazy(() =>
  import("./pages/InvestmentDetailPage").then((m) => ({
    default: m.InvestmentDetailPage,
  })),
);
const InvestmentAdminPage = lazy(() =>
  import("./pages/InvestmentAdminPage").then((m) => ({
    default: m.InvestmentAdminPage,
  })),
);
const AdminManagementPage = lazy(() =>
  import("./pages/AdminManagementPage").then((m) => ({
    default: m.AdminManagementPage,
  })),
);
const ContentEditorPage = lazy(() =>
  import("./pages/ContentEditorPage").then((m) => ({
    default: m.ContentEditorPage,
  })),
);

const PortfolioPage = lazy(() =>
  import("./pages/PortfolioPage").then((m) => ({ default: m.PortfolioPage })),
);
const AssetsPage = lazy(() =>
  import("./pages/AssetsPage").then((m) => ({ default: m.AssetsPage })),
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage })),
);
const DistributionsPage = lazy(() =>
  import("./pages/DistributionsPage").then((m) => ({
    default: m.DistributionsPage,
  })),
);
const AnalyticsPage = lazy(() =>
  import("./pages/AnalyticsPage").then((m) => ({ default: m.AnalyticsPage })),
);
const DocumentsPage = lazy(() =>
  import("./pages/DocumentsPage").then((m) => ({ default: m.DocumentsPage })),
);
const FounderPage = lazy(() =>
  import("./pages/FounderPage").then((m) => ({ default: m.FounderPage })),
);

const IcelandPage = lazy(() =>
  import("./pages/IcelandPage").then((m) => ({ default: m.IcelandPage })),
);
const PanamaPage = lazy(() =>
  import("./pages/PanamaPage").then((m) => ({ default: m.PanamaPage })),
);
const MadeiraPage = lazy(() =>
  import("./pages/MadeiraPage").then((m) => ({ default: m.MadeiraPage })),
);

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48 bg-muted/60" />
      <div className="grid grid-cols-4 gap-4">
        {["k1", "k2", "k3", "k4"].map((k) => (
          <Skeleton key={k} className="h-28 bg-muted/60 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-64 bg-muted/60 rounded-lg" />
    </div>
  );
}

// ── Theme sync: apply light/dark class to <html> ──────────────────────────────
function ThemeSync() {
  const { isLightMode } = useThemeStore();

  useEffect(() => {
    const root = document.documentElement;
    if (isLightMode) {
      root.classList.add("light");
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
    }
  }, [isLightMode]);

  return null;
}

// ── Settings sync: hydrate locale store from backend, persist changes ──────────
function LocaleSettingsSync() {
  const { data: settings } = useUserSettings();
  const updateUserSettings = useUpdateUserSettings();
  const { currency, language, setCurrency, setLanguage } = useLocaleStore();

  // Hydrate store from backend on first load
  useEffect(() => {
    if (!settings) return;
    const validCurrencies = ["USD", "PLN", "ISK", "EUR"] as const;
    const validLanguages = ["en", "pl"] as const;
    if (
      validCurrencies.includes(
        settings.currency as (typeof validCurrencies)[number],
      )
    ) {
      setCurrency(settings.currency as (typeof validCurrencies)[number]);
    }
    if (
      validLanguages.includes(
        settings.language as (typeof validLanguages)[number],
      )
    ) {
      setLanguage(settings.language as (typeof validLanguages)[number]);
    }
  }, [settings, setCurrency, setLanguage]);

  // Persist changes back to backend when locale store changes
  const mutate = updateUserSettings.mutate;
  useEffect(() => {
    if (!settings) return;
    if (settings.currency === currency && settings.language === language)
      return;
    mutate({ currency, language });
  }, [currency, language, settings, mutate]);

  return null;
}

// ── Auth guard ────────────────────────────────────────────────────────────────
function AuthGuard({
  title,
  children,
}: { title: string; children: React.ReactNode }) {
  const { loginStatus, identity } = useInternetIdentity();

  if (loginStatus === "initializing") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center gold-glow animate-pulse">
            <span className="font-display font-black text-xl text-[oklch(0.12_0_0)]">
              V
            </span>
          </div>
          <Skeleton className="h-3 w-32 bg-muted/60" />
        </div>
      </div>
    );
  }

  const isAuthenticated =
    loginStatus === "success" ||
    (identity != null && !identity.getPrincipal().isAnonymous());

  if (!isAuthenticated) return <LoginPage />;

  return (
    <>
      <LocaleSettingsSync />
      <Layout title={title}>{children}</Layout>
    </>
  );
}

// ── Admin guard ───────────────────────────────────────────────────────────────
function AdminGuard({
  title,
  children,
}: { title: string; children: React.ReactNode }) {
  const { loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { isInvestorModePreview } = useInvestorModeStore();

  if (loginStatus === "initializing" || isAdminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center gold-glow animate-pulse">
            <span className="font-display font-black text-xl text-[oklch(0.12_0_0)]">
              V
            </span>
          </div>
          <Skeleton className="h-3 w-32 bg-muted/60" />
        </div>
      </div>
    );
  }

  const isAuthenticated =
    loginStatus === "success" ||
    (identity != null && !identity.getPrincipal().isAnonymous());

  if (!isAuthenticated) return <LoginPage />;

  const effectivelyAdmin = isAdmin && !isInvestorModePreview;

  if (!effectivelyAdmin) {
    return (
      <Navigate
        to="/portal/projects"
        search={{ accessDenied: "true" } as Record<string, string>}
      />
    );
  }

  return (
    <>
      <LocaleSettingsSync />
      <Layout title={title}>{children}</Layout>
    </>
  );
}

// ── Route definitions ─────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <>
      <ThemeSync />
      <Outlet />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthGuard title="Dashboard">
      <Suspense fallback={<PageLoader />}>
        <DashboardPage />
      </Suspense>
    </AuthGuard>
  ),
});

const revenueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/revenue",
  component: () => (
    <AuthGuard title="Revenue">
      <Suspense fallback={<PageLoader />}>
        <RevenuePage />
      </Suspense>
    </AuthGuard>
  ),
});

const tenantsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tenants",
  component: () => (
    <AuthGuard title="Tenants">
      <Suspense fallback={<PageLoader />}>
        <TenantsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const propertiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/properties",
  component: () => (
    <AuthGuard title="Properties">
      <Suspense fallback={<PageLoader />}>
        <PropertiesPage />
      </Suspense>
    </AuthGuard>
  ),
});

const investmentPortalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portal/projects",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <InvestmentPortalPage />
    </Suspense>
  ),
});

const investmentDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portal/projects/$investmentId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <InvestmentDetailPage />
    </Suspense>
  ),
});

const investmentAdminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portal/admin",
  component: () => (
    <AdminGuard title="Project Management">
      <Suspense fallback={<PageLoader />}>
        <InvestmentAdminPage />
      </Suspense>
    </AdminGuard>
  ),
});

const adminManagementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portal/admins",
  component: () => (
    <AdminGuard title="Admin Management">
      <Suspense fallback={<PageLoader />}>
        <AdminManagementPage />
      </Suspense>
    </AdminGuard>
  ),
});

const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio",
  component: () => (
    <AuthGuard title="Portfolio">
      <Suspense fallback={<PageLoader />}>
        <PortfolioPage />
      </Suspense>
    </AuthGuard>
  ),
});

const icelandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio/iceland",
  component: () => (
    <AuthGuard title="Iceland — Stability Asset">
      <Suspense fallback={<PageLoader />}>
        <IcelandPage />
      </Suspense>
    </AuthGuard>
  ),
});

const panamaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio/panama",
  component: () => (
    <AuthGuard title="Panama — Growth Asset">
      <Suspense fallback={<PageLoader />}>
        <PanamaPage />
      </Suspense>
    </AuthGuard>
  ),
});

const madeiraRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio/madeira",
  component: () => (
    <AuthGuard title="Madeira — STR Cashflow Asset">
      <Suspense fallback={<PageLoader />}>
        <MadeiraPage />
      </Suspense>
    </AuthGuard>
  ),
});

const assetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/assets",
  component: () => (
    <AuthGuard title="Assets">
      <Suspense fallback={<PageLoader />}>
        <AssetsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  component: () => (
    <AuthGuard title="Projects">
      <Suspense fallback={<PageLoader />}>
        <ProjectsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const distributionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/distributions",
  component: () => (
    <AuthGuard title="Distributions">
      <Suspense fallback={<PageLoader />}>
        <DistributionsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analytics",
  component: () => (
    <AuthGuard title="Analytics">
      <Suspense fallback={<PageLoader />}>
        <AnalyticsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const documentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/documents",
  component: () => (
    <AuthGuard title="Documents">
      <Suspense fallback={<PageLoader />}>
        <DocumentsPage />
      </Suspense>
    </AuthGuard>
  ),
});

const founderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/founder",
  component: () => (
    <AuthGuard title="Founder Update">
      <Suspense fallback={<PageLoader />}>
        <FounderPage />
      </Suspense>
    </AuthGuard>
  ),
});

const contentEditorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/content-editor",
  component: () => (
    <AdminGuard title="Content Editor">
      <Suspense fallback={<PageLoader />}>
        <ContentEditorPage />
      </Suspense>
    </AdminGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  revenueRoute,
  tenantsRoute,
  propertiesRoute,
  investmentPortalRoute,
  investmentDetailRoute,
  investmentAdminRoute,
  adminManagementRoute,
  portfolioRoute,
  icelandRoute,
  panamaRoute,
  madeiraRoute,
  assetsRoute,
  projectsRoute,
  distributionsRoute,
  analyticsRoute,
  documentsRoute,
  founderRoute,
  contentEditorRoute,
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
