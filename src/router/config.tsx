import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Blog from "../pages/blog/page";
import BlogWindowCleaningCost from "../pages/blog/window-cleaning-cost-springfield-mo/page";
import BlogPressureWashingCost from "../pages/blog/pressure-washing-cost-springfield-mo/page";
import BlogDeckRestorationCost from "../pages/blog/deck-restoration-cost-springfield-mo/page";
import BlogHouseWashingCost from "../pages/blog/house-washing-cost-springfield-mo/page";
import BlogProfessionalWindowCleaningBenefits from "../pages/blog/professional-window-cleaning-benefits/page";
import BlogSoftWashingVsPressureWashing from "../pages/blog/soft-washing-vs-pressure-washing/page";
import BlogHowOftenCleanWindows from "../pages/blog/how-often-clean-windows/page";
import BlogHardWaterStainsWindows from "../pages/blog/how-to-remove-hard-water-stains-from-windows/page";
import BlogRemoveAlgaeMoldFromSiding from "../pages/blog/remove-algae-mold-from-siding/page";
import BlogStreakyWindowsAfterCleaning from "../pages/blog/streaky-windows-after-cleaning/page";
import BlogRemoveRedClayStainsConcrete from "../pages/blog/remove-red-clay-stains-concrete-springfield/page";
import BlogChristmasLightInstallation from "../pages/blog/christmas-light-installation-springfield-mo/page";
import BlogBlackStreaksOnGutters from "../pages/blog/black-streaks-on-gutters/page";
import BlogSolarPanelCleaningOzarks from "../pages/blog/solar-panel-cleaning-ozarks/page";
import BlogFoggyWindowsBetweenPanes from "../pages/blog/foggy-windows-between-panes-springfield/page";
import BlogCleanSecondStoryWindowsSafely from "../pages/blog/clean-second-story-windows-safely/page";
import BlogCleanWindowScreensTracks from "../pages/blog/clean-window-screens-tracks/page";
import BlogWhatWindowCleaningIncludes from "../pages/blog/what-window-cleaning-includes-springfield/page";
import FAQPage from "../pages/faq/page";
import OzarkMOPage from "../pages/ozark-mo/page";
import CommercialWindowCleaningPage from "../pages/commercial-window-cleaning-springfield-mo/page";
import PrivacyPolicyPage from "../pages/privacy-policy/page";
import TermsOfServicePage from "../pages/terms-of-service/page";
import CookiePolicyPage from "../pages/cookie-policy/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/window-cleaning-cost-springfield-mo",
    element: <BlogWindowCleaningCost />,
  },
  {
    path: "/blog/pressure-washing-cost-springfield-mo",
    element: <BlogPressureWashingCost />,
  },
  {
    path: "/blog/deck-restoration-cost-springfield-mo",
    element: <BlogDeckRestorationCost />,
  },
  {
    path: "/blog/house-washing-cost-springfield-mo",
    element: <BlogHouseWashingCost />,
  },
  {
    path: "/blog/professional-window-cleaning-benefits",
    element: <BlogProfessionalWindowCleaningBenefits />,
  },
  {
    path: "/blog/soft-washing-vs-pressure-washing",
    element: <BlogSoftWashingVsPressureWashing />,
  },
  {
    path: "/blog/how-often-clean-windows",
    element: <BlogHowOftenCleanWindows />,
  },
  {
    path: "/blog/how-to-remove-hard-water-stains-from-windows",
    element: <BlogHardWaterStainsWindows />,
  },
  {
    path: "/blog/remove-algae-mold-from-siding",
    element: <BlogRemoveAlgaeMoldFromSiding />,
  },
  {
    path: "/blog/streaky-windows-after-cleaning",
    element: <BlogStreakyWindowsAfterCleaning />,
  },
  {
    path: "/blog/remove-red-clay-stains-concrete-springfield",
    element: <BlogRemoveRedClayStainsConcrete />,
  },
  {
    path: "/blog/christmas-light-installation-springfield-mo",
    element: <BlogChristmasLightInstallation />,
  },
  {
    path: "/blog/black-streaks-on-gutters",
    element: <BlogBlackStreaksOnGutters />,
  },
  {
    path: "/blog/solar-panel-cleaning-ozarks",
    element: <BlogSolarPanelCleaningOzarks />,
  },
  {
    path: "/blog/foggy-windows-between-panes-springfield",
    element: <BlogFoggyWindowsBetweenPanes />,
  },
  {
    path: "/blog/clean-second-story-windows-safely",
    element: <BlogCleanSecondStoryWindowsSafely />,
  },
  {
    path: "/blog/clean-window-screens-tracks",
    element: <BlogCleanWindowScreensTracks />,
  },
  {
    path: "/blog/what-window-cleaning-includes-springfield",
    element: <BlogWhatWindowCleaningIncludes />,
  },
  {
    path: "/faq",
    element: <FAQPage />,
  },
  {
    path: "/ozark-mo",
    element: <OzarkMOPage />,
  },
  {
    path: "/commercial-window-cleaning-springfield-mo",
    element: <CommercialWindowCleaningPage />,
  },
  {
    path: "/privacy-policy",
    element: <PrivacyPolicyPage />,
  },
  {
    path: "/terms-of-service",
    element: <TermsOfServicePage />,
  },
  {
    path: "/cookie-policy",
    element: <CookiePolicyPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;