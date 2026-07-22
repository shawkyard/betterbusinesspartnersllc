// ============================================================
// betterbusinesspartnersllc.com — App Router
// 100+ routes: 20 industries, 7 services, blog, portfolio, etc.
// ============================================================

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ScrollToTop from "./components/ScrollToTop";
import SiteLayout from "./components/SiteLayout";
import ScanDrawer from "./components/ScanDrawer";
import StickyCTABar from "./components/StickyCTABar";
import { ScanProvider, useScan } from "./contexts/ScanContext";
import ScottAgent from "./components/ScottAgent";
import AveryAgent from "./components/AveryAgent";
import { useLocation } from "wouter";

import AudiencePage from './pages/AudiencePage';
// Core pages
import Home from "./pages/Home";
import FoundersMessage from "./pages/FoundersMessage";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import AIAgents from "./pages/AIAgents";
import Contact from "./pages/Contact";
import Systems from "./pages/Systems";
import SystemDetail from "./pages/SystemDetail";
import Platform from "./pages/Platform";
import Clients from "./pages/Clients";
import Websites from "./pages/Websites";
import WebApps from "./pages/WebApps";
import Marketing from "./pages/Marketing";

// Industry pages
import SoftwarePage from "./pages/industries/Software";
import HealthcarePage from "./pages/industries/Healthcare";
import RealEstatePage from "./pages/industries/RealEstate";
import LegalPage from "./pages/industries/Legal";
import FinancePage from "./pages/industries/Finance";
import ConstructionPage from "./pages/industries/Construction";
import AutomotivePage from "./pages/industries/Automotive";
import RestaurantsPage from "./pages/industries/Restaurants";
import HomeServicesPage from "./pages/industries/HomeServices";
import InsurancePage from "./pages/industries/Insurance";
import DentalPage from "./pages/industries/Dental";
import FitnessPage from "./pages/industries/Fitness";
import EducationPage from "./pages/industries/Education";
import RetailPage from "./pages/industries/Retail";
import LogisticsPage from "./pages/industries/Logistics";
import ManufacturingPage from "./pages/industries/Manufacturing";
import HospitalityPage from "./pages/industries/Hospitality";
import NonprofitsPage from "./pages/industries/Nonprofits";
import MarketingAgenciesPage from "./pages/industries/MarketingAgencies";
import EcommercePage from "./pages/industries/Ecommerce";

import CreativeStudio from "./pages/CreativeStudio";
import WebsiteStudio from "./pages/WebsiteStudio";
import AILeadGenTool from "./pages/AILeadGenTool";
import AveryAI from "./pages/AveryAI";
import PlainEnglishGuide from "./pages/PlainEnglishGuide";
import SmallBusinessLanding from "./pages/SmallBusinessLanding";
import SaaSLicensing from "./pages/SaaSLicensing";
import AveryAITech from "./pages/AveryAITech";
import MortgageEngine from "./pages/MortgageEngine";
import RealEstateEngine from "./pages/RealEstateEngine";
import MortgageLeadGen from "./pages/MortgageLeadGen";
import RegenMedEngine from "./pages/RegenMedEngine";
import Top5PercentEngine from "./pages/Top5PercentEngine";
import ICPIntelligenceSprint from "./pages/ICPIntelligenceSprint";
import RealtorLeadGen from "./pages/RealtorLeadGen";
import HighTicketVerticals from "./pages/HighTicketVerticals";
import SiteBuilderWizard from "./pages/SiteBuilderWizard";
import DIYWebsiteBuilder from "./pages/DIYWebsiteBuilder";
import RevenuePageHub from "./pages/RevenuePageHub";
import GrowthPathWizard from "./pages/GrowthPathWizard";
import MySites from "./pages/MySites";
import SitePreview from "./pages/SitePreview";
import SiteEnhancer from "./pages/SiteEnhancer";
import SiteEditor from "./pages/SiteEditor";
import SiteUp from "./pages/SiteUp";
import BuilderDesk from "./pages/BuilderDesk";

// Industries hub + Blog + Services hub
import IndustriesHub from "./pages/IndustriesHub";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import ServicesHub from "./pages/ServicesHub";
import Investor from "./pages/Investor";
import InvestorArea from "./pages/InvestorArea";
import Newsletter1 from "./pages/Newsletter1";
import ChamberOfCommerce from "./pages/ChamberOfCommerce";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";

// New industry-specific pages (20 targeted verticals)
import RoofingPage from "./pages/industries/Roofing";
import ElectricalPage from "./pages/industries/Electrical";
import PlumbingPage from "./pages/industries/Plumbing";
import HvacPage from "./pages/industries/Hvac";
import SolarPage from "./pages/industries/Solar";
import AutoDealersPage from "./pages/industries/AutoDealers";
import InsuranceAgencyPage from "./pages/industries/InsuranceAgency";
import RealEstateAgentsPage from "./pages/industries/RealEstateAgents";
import FlooringPage from "./pages/industries/FlooringCompany";
import LandscapingPage from "./pages/industries/Landscaping";
import DentalPracticePage from "./pages/industries/DentalPractice";
import ChiropracticPage from "./pages/industries/Chiropractic";
import RestaurantPage from "./pages/industries/RestaurantBusiness";
import FitnessGymPage from "./pages/industries/FitnessGym";
import LawFirmPage from "./pages/industries/LawFirm";
import AccountingPage from "./pages/industries/Accounting";
import PestControlPage from "./pages/industries/PestControl";
import WindowsDoorsPage from "./pages/industries/WindowsDoors";
import PaintingPage from "./pages/industries/Painting";
import GeneralContractorsPage from "./pages/industries/GeneralContractors";
import IndustriesHubNew from "./pages/Industries";
// New industry pages — Health/Medical
import MedSpaPage from "./pages/industries/MedSpa";
import PhysicalTherapyPage from "./pages/industries/PhysicalTherapy";
import MentalHealthPage from "./pages/industries/MentalHealth";
import HomeHealthPage from "./pages/industries/HomeHealth";
import OptometryPage from "./pages/industries/Optometry";
// New industry pages — Real Estate / Finance / Mortgage
import MortgageBrokersPage from "./pages/industries/MortgageBrokers";
import PropertyManagementPage from "./pages/industries/PropertyManagement";
import CreditRepairPage from "./pages/industries/CreditRepair";
import CommercialRealEstatePage from "./pages/industries/CommercialRealEstate";
import FinancialAdvisorsPage from "./pages/industries/FinancialAdvisors";
// New industry pages — Professional / Retail
import StaffingRecruitingPage from "./pages/industries/StaffingRecruiting";
import VeterinaryPage from "./pages/industries/Veterinary";
import PhotographyPage from "./pages/industries/Photography";
import CleaningServicesPage from "./pages/industries/CleaningServices";
import MovingCompaniesPage from "./pages/industries/MovingCompanies";
import AutoRepairPage from "./pages/industries/AutoRepair";
import MarketingAgencyPage from "./pages/industries/MarketingAgency";
import WindowCleaningPage from "./pages/industries/WindowCleaning";
import CRMPage from "./pages/CRM";
// New dedicated service pages
import AIChatbotsTrainingBots from "./pages/AIChatbotsTrainingBots";
import AIAgentDevelopment from "./pages/AIAgentDevelopment";
import AIWorkforce from "./pages/AIWorkforce";
import AILeadGeneration from "./pages/AILeadGeneration";
import AITrainingSmallBusiness from "./pages/AITrainingSmallBusiness";
import MobileApps from "./pages/MobileApps";
import BusinessAutomation from "./pages/BusinessAutomation";
import AIVirtualAssistant from "./pages/AIVirtualAssistant";
import ROICalculators from "./pages/ROICalculators";
import AIConsulting from "./pages/AIConsulting";
import AICopywriting from "./pages/AICopywriting";
import BrandIdentity from "./pages/BrandIdentity";
import Cybersecurity from "./pages/Cybersecurity";
import AIChiefOfStaff from "./pages/AIChiefOfStaff";
import AISalesMessagingEngine from "./pages/AISalesMessagingEngine";
import MultiAIStudio from "./pages/MultiAIStudio";
// Revenue Pages Hub
import HubScanIntake from "./pages/hub/HubScanIntake";
import HubScanResults from "./pages/hub/HubScanResults";
import HubPagePreview from "./pages/hub/HubPagePreview";
import HubCheckout from "./pages/hub/HubCheckout";
import HubConfirmation from "./pages/hub/HubConfirmation";
import HubCustomerPortal from "./pages/hub/HubCustomerPortal";
import HubAdminDashboard from "./pages/hub/HubAdminDashboard";
import HubPublicIndex from "./pages/hub/HubPublicIndex";
import HubPublicPage from "./pages/hub/HubPublicPage";

// AI Growth Lab + Tools
import AIGrowthLab from "./pages/AIGrowthLab";
import ICPScanner from "./pages/tools/ICPScanner";
import AgentPage from "./pages/AgentPage";
import SamplePageViewer from "./pages/SamplePageViewer";
import WebsiteROICalculator from "./pages/tools/WebsiteROICalculator";
import AIChatbotPlanner from "./pages/tools/AIChatbotPlanner";
import LocalSEOGrowthPlan from "./pages/tools/LocalSEOGrowthPlan";
import LandingPageBuilder from "./pages/tools/LandingPageBuilder";
import SalesEmailGenerator from "./pages/tools/SalesEmailGenerator";
import AIBusinessSystemPlanner from "./pages/tools/AIBusinessSystemPlanner";
import LeadGenAgentPlanner from "./pages/tools/LeadGenAgentPlanner";
import AutomationROICalculator from "./pages/tools/AutomationROICalculator";
import AIPhoneAgentPlanner from "./pages/tools/AIPhoneAgentPlanner";
import WebsiteGrowthAudit from "./pages/tools/WebsiteGrowthAudit";
import FollowUpSequenceBuilder from "./pages/tools/FollowUpSequenceBuilder";
import LeadQualificationScorecard from "./pages/tools/LeadQualificationScorecard";
import DeckBuilder from "./pages/DeckBuilder";
import LoyaltyIQ from "./pages/LoyaltyIQ";
import HowMorePagesGrowTraffic from "./pages/HowMorePagesGrowTraffic";
import OrderGraphics from "./pages/OrderGraphics";
import CommissionCalculator from "./pages/CommissionCalculator";
import CommissionsDashboard from "./pages/CommissionsDashboard";
import Partners from "./pages/Partners";
import UseCases from "./pages/UseCases";
import HistoryPage from "./pages/History";
import PhilosophyPage from "./pages/Philosophy";
import DemoCustomerSite from "./pages/DemoCustomerSite";
import AdminSiteBuilder from "./pages/admin/SiteBuilder";
import AdminIndex from "./pages/admin/AdminIndex";
import AdminPartners from "./pages/admin/Partners";
import AdminCampaigns from "./pages/admin/Campaigns";
import TeamLogin from "./pages/TeamLogin";
import PartnerCard from "./pages/PartnerCard";
import PartnerJoin from "./pages/PartnerJoin";
import PartnerDashboard from "./pages/PartnerDashboard";
import Testimonials from "./pages/Testimonials";
import AudiencesHub from "./pages/AudiencesHub";
import Company from "./pages/Company";
import InvestorGated from "./pages/InvestorGated";
import SalesRepsGated from "./pages/SalesRepsGated";
import CreditReportingAgenciesPage from "./pages/CreditReportingAgencies";
import RoiCalculatorPage from "./pages/RoiCalculatorPage";
import HowItWorks from "./pages/HowItWorks";
import WhyAudiencePages from "./pages/WhyAudiencePages";
import Start from "./pages/Start";
import PartnersApply from "./pages/PartnersApply";
import PartnerOnboard from "./pages/PartnerOnboard";
import PartnerOnboardReturn from "./pages/PartnerOnboardReturn";
import RecruitCard from "./pages/RecruitCard";
import Transformations from "./pages/Transformations";
import TransformationCasePage from "./pages/TransformationCase";
import TransformationsRequestPreview from "./pages/TransformationsRequestPreview";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import PartnerPortal from "./pages/PartnerPortal";

// === Version C staging (private preview, not linked from live navigation) ===
import AudienceRevenueSystemPreview from "./staging/version-c/AudienceRevenueSystemPreview";
import ExampleAudiencePage from "./staging/version-c/ExampleAudiencePage";
import AudienceRevenuePartnersPreview from "./staging/version-c/AudienceRevenuePartnersPreview";

// === TikTok 24-Hour Audience Revenue Engine™ Blowout ===
import TiktokAudienceRevenueEngine from "./pages/TiktokAudienceRevenueEngine";
import AudienceRevenueEngineWelcome from "./pages/AudienceRevenueEngineWelcome";

// === BBP Internal People Portal (/team/*) ===
import PortalDashboard from "./pages/portal/Dashboard";
import PortalPipeline from "./pages/portal/Pipeline";
import PortalSites from "./pages/portal/Sites";
import PortalAssignments from "./pages/portal/Assignments";
import PortalResources from "./pages/portal/Resources";
import PortalSubmitWork from "./pages/portal/SubmitWork";
import PortalDirectory from "./pages/portal/Directory";
import PortalOnboarding from "./pages/portal/Onboarding";
import PortalCampaigns from "./pages/portal/Campaigns";
import PortalReps from "./pages/portal/Reps";
import PortalPricing from "./pages/portal/Pricing";
import PortalCreateKit from "./pages/portal/CreateKit";
import PortalKitHistory from "./pages/portal/KitHistory";
import PortalCRM from "./pages/portal/CRMPortal";
import PortalCollateral from "./pages/portal/Collateral";
import SharePage from "./pages/SharePage";
import KitPage from "./pages/KitPage";
import Portfolio from "./pages/Portfolio";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <>
      <ScrollToTop />
      <Switch>
        {/* === Version C staging — private preview, not linked from live nav === */}
        <Route path="/audience-revenue-system-preview" component={AudienceRevenueSystemPreview} />
        <Route path="/audience-revenue-system-preview/examples/:industry" component={ExampleAudiencePage} />
        <Route path="/audience-revenue-partners-preview" component={AudienceRevenuePartnersPreview} />

        {/* === TikTok 24-Hour Audience Revenue Engine™ Blowout (paid TikTok traffic only) === */}
        <Route path="/tiktok-audience-revenue-engine" component={TiktokAudienceRevenueEngine} />
        <Route path="/audience-revenue-engine-welcome" component={AudienceRevenueEngineWelcome} />

        {/* Core */}
        <Route path="/" component={Home} />
        <Route path="/start" component={Start} />
        <Route path="/roi-calculator" component={RoiCalculatorPage} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/why-audience-pages" component={WhyAudiencePages} />
        <Route path="/founders-message" component={FoundersMessage} />
        <Route path="/about" component={About} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/partners" component={Partners} />
        <Route path="/use-cases" component={UseCases} />
        <Route path="/transformations" component={Transformations} />
        <Route path="/transformations/request-preview" component={TransformationsRequestPreview} />
        <Route path="/transformations/:slug" component={TransformationCasePage} />
        <Route path="/case-studies" component={CaseStudies} />
        <Route path="/case-studies/:slug" component={CaseStudyDetail} />
        <Route path="/history" component={HistoryPage} />
        <Route path="/philosophy" component={PhilosophyPage} />
        <Route path="/demo/:slug" component={DemoCustomerSite} />
        <Route path="/demo/_preview/:token" component={DemoCustomerSite} />
        <Route path="/admin" component={AdminIndex} />
        <Route path="/admin/site-builder" component={AdminSiteBuilder} />
        <Route path="/admin/partners" component={AdminPartners} />
        <Route path="/admin/campaigns" component={AdminCampaigns} />
        <Route path="/team-login" component={TeamLogin} />
        <Route path="/login" component={TeamLogin} />
        {/* Public prospect-facing collateral share page (rep attribution) */}
        <Route path="/s/:token" component={SharePage} />
        <Route path="/k/:token" component={KitPage} />
        <Route path="/portfolio" component={Portfolio} />
        {/* === BBP Internal People Portal (custom team auth, separate from /portal/:slug partner portal) === */}
        <Route path="/team" component={PortalDashboard} />
        <Route path="/team/pipeline" component={PortalPipeline} />
        <Route path="/team/sites" component={PortalSites} />
        <Route path="/team/campaigns" component={PortalCampaigns} />
        <Route path="/team/reps" component={PortalReps} />
        <Route path="/team/pricing" component={PortalPricing} />
        <Route path="/team/crm" component={PortalCRM} />
        <Route path="/team/collateral" component={PortalCollateral} />
        <Route path="/team/kit" component={PortalCreateKit} />
        <Route path="/team/kits" component={PortalKitHistory} />
        <Route path="/team/assignments" component={PortalAssignments} />
        <Route path="/team/resources" component={PortalResources} />
        <Route path="/team/submit" component={PortalSubmitWork} />
        <Route path="/team/directory" component={PortalDirectory} />
        <Route path="/team/onboarding" component={PortalOnboarding} />
        <Route path="/p/:slug/dashboard" component={PartnerDashboard} />
        <Route path="/p/:slug" component={PartnerCard} />
        {/* Tap & Earn — /refer/:slug is the canonical NFC + QR route; /p/:slug stays as a back-compat alias. */}
        <Route path="/refer/:slug/dashboard" component={PartnerDashboard} />
        <Route path="/refer/:slug" component={PartnerCard} />
        <Route path="/refer/join" component={PartnerJoin} />
        <Route path="/partners/apply" component={PartnersApply} />
        {/* Phase 3 of Partner Program 2.0 — Stripe Connect Express hosted onboarding. */}
        {/* /onboard/return must come BEFORE /onboard so wouter doesn't swallow it. */}
        <Route path="/portal/:slug/onboard/return" component={PartnerOnboardReturn} />
        <Route path="/portal/:slug/onboard" component={PartnerOnboard} />
        {/* Phase 7 of Partner Program 2.0 — the full partner portal. */}
        <Route path="/portal/:slug" component={PartnerPortal} />
        {/* Phase 5 of Partner Program 2.0 — closed-recruit e-cards. */}
        <Route path="/recruit/:recruiter" component={RecruitCard} />
        <Route path="/testimonials" component={Testimonials} />
        <Route path="/audiences" component={AudiencesHub} />
        <Route path="/company" component={Company} />
        <Route path="/investor" component={InvestorGated} />
        <Route path="/sales-reps" component={SalesRepsGated} />
        <Route path="/order-graphics" component={OrderGraphics} />
        <Route path="/ai-agents" component={AIAgents} />
        <Route path="/contact" component={Contact} />
        <Route path="/credit-reporting-agencies" component={CreditReportingAgenciesPage} />
        <Route path="/cra" component={CreditReportingAgenciesPage} />
        <Route path="/request" component={Start} />
        <Route path="/scan" component={Start} />
        <Route path="/get-started" component={Start} />
        <Route path="/book" component={Start} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/creative-studio" component={CreativeStudio} />

        {/* Legacy routes */}
        <Route path="/systems" component={Systems} />
        <Route path="/systems/:slug" component={SystemDetail} />
        <Route path="/platform" component={Platform} />
        <Route path="/clients" component={Clients} />
        <Route path="/websites" component={Websites} />
        <Route path="/web-apps" component={WebApps} />
        <Route path="/marketing" component={Marketing} />

        {/* Industries Hub */}
        <Route path="/industries" component={IndustriesHubNew} />
        <Route path="/industries-v1" component={IndustriesHub} />

        {/* New targeted industry pages */}
        <Route path="/industries/roofing" component={RoofingPage} />
        <Route path="/industries/electrical" component={ElectricalPage} />
        <Route path="/industries/plumbing" component={PlumbingPage} />
        <Route path="/industries/hvac" component={HvacPage} />
        <Route path="/industries/solar" component={SolarPage} />
        <Route path="/industries/auto-dealers" component={AutoDealersPage} />
        <Route path="/industries/insurance-agency" component={InsuranceAgencyPage} />
        <Route path="/industries/real-estate-agents" component={RealEstateAgentsPage} />
        <Route path="/industries/flooring" component={FlooringPage} />
        <Route path="/industries/landscaping" component={LandscapingPage} />
        <Route path="/industries/dental-practice" component={DentalPracticePage} />
        <Route path="/industries/chiropractic" component={ChiropracticPage} />
        <Route path="/industries/restaurant" component={RestaurantPage} />
        <Route path="/industries/fitness-gym" component={FitnessGymPage} />
        <Route path="/industries/law-firm" component={LawFirmPage} />
        <Route path="/industries/law-firms" component={LawFirmPage} />
        <Route path="/industries/accounting" component={AccountingPage} />
        <Route path="/industries/pest-control" component={PestControlPage} />
        <Route path="/industries/windows-doors" component={WindowsDoorsPage} />
        <Route path="/industries/painting" component={PaintingPage} />
        <Route path="/industries/general-contractors" component={GeneralContractorsPage} />

        {/* New targeted industry pages — Health & Medical */}
        <Route path="/industries/med-spa" component={MedSpaPage} />
        <Route path="/industries/physical-therapy" component={PhysicalTherapyPage} />
        <Route path="/industries/mental-health" component={MentalHealthPage} />
        <Route path="/industries/home-health" component={HomeHealthPage} />
        <Route path="/industries/optometry" component={OptometryPage} />

        {/* New targeted industry pages — Real Estate / Finance / Mortgage */}
        <Route path="/industries/mortgage-brokers" component={MortgageBrokersPage} />
        <Route path="/industries/property-management" component={PropertyManagementPage} />
        <Route path="/industries/credit-repair" component={CreditRepairPage} />
        <Route path="/industries/commercial-real-estate" component={CommercialRealEstatePage} />
        <Route path="/industries/financial-advisors" component={FinancialAdvisorsPage} />

        {/* New targeted industry pages — Professional / Retail */}
        <Route path="/industries/staffing-recruiting" component={StaffingRecruitingPage} />
        <Route path="/industries/veterinary" component={VeterinaryPage} />
        <Route path="/industries/photography" component={PhotographyPage} />
        <Route path="/industries/cleaning-services" component={CleaningServicesPage} />
        <Route path="/industries/moving-companies" component={MovingCompaniesPage} />
        <Route path="/industries/auto-repair" component={AutoRepairPage} />
        <Route path="/industries/marketing-agency" component={MarketingAgencyPage} />
        <Route path="/industries/window-cleaning" component={WindowCleaningPage} />

        {/* Industry pages */}
        <Route path="/industries/software" component={SoftwarePage} />
        <Route path="/industries/healthcare" component={HealthcarePage} />
        <Route path="/industries/real-estate" component={RealEstatePage} />
        <Route path="/industries/legal" component={LegalPage} />
        <Route path="/industries/finance" component={FinancePage} />
        <Route path="/industries/construction" component={ConstructionPage} />
        <Route path="/industries/automotive" component={AutomotivePage} />
        <Route path="/industries/restaurants" component={RestaurantsPage} />
        <Route path="/industries/home-services" component={HomeServicesPage} />
        <Route path="/industries/insurance" component={InsurancePage} />
        <Route path="/industries/dental" component={DentalPage} />
        <Route path="/industries/fitness" component={FitnessPage} />
        <Route path="/industries/education" component={EducationPage} />
        <Route path="/industries/retail" component={RetailPage} />
        <Route path="/industries/logistics" component={LogisticsPage} />
        <Route path="/industries/manufacturing" component={ManufacturingPage} />
        <Route path="/industries/hospitality" component={HospitalityPage} />
        <Route path="/industries/nonprofits" component={NonprofitsPage} />
        <Route path="/industries/marketing-agencies" component={MarketingAgenciesPage} />
        <Route path="/industries/ecommerce" component={EcommercePage} />

        {/* Services Hub */}
        <Route path="/services" component={ServicesHub} />

        {/* Services pages — dedicated pages */}
        <Route path="/services/ai-websites" component={Websites} />
        <Route path="/services/web-apps" component={WebApps} />
        <Route path="/services/ai-agents" component={AIAgentDevelopment} />
        <Route path="/services/ai-agents-service" component={AIAgentDevelopment} />
        <Route path="/services/ai-chatbots" component={AIChatbotsTrainingBots} />
        <Route path="/services/ai-chatbots-training" component={AIChatbotsTrainingBots} />
        <Route path="/services/ai-phone-agents" component={AIAgentDevelopment} />
        <Route path="/services/lead-generation" component={AILeadGeneration} />
        <Route path="/services/automation" component={BusinessAutomation} />
        <Route path="/services/business-automation" component={BusinessAutomation} />
        <Route path="/services/web-apps-portals" component={WebApps} />
        <Route path="/services/ai-workforce" component={AIWorkforce} />
        <Route path="/ai-training" component={AITrainingSmallBusiness} />
        <Route path="/services/mobile-apps" component={MobileApps} />
        <Route path="/services/ai-virtual-assistant" component={AIVirtualAssistant} />
        <Route path="/ai-virtual-assistant" component={AIVirtualAssistant} />
        <Route path="/services/roi-calculators" component={ROICalculators} />
        <Route path="/services/ai-consulting" component={AIConsulting} />
        <Route path="/ai-consulting" component={AIConsulting} />
        <Route path="/services/ai-copywriting" component={AICopywriting} />
        <Route path="/services/brand-identity" component={BrandIdentity} />
        <Route path="/services/cybersecurity" component={Cybersecurity} />
        <Route path="/services/ai-chief-of-staff" component={AIChiefOfStaff} />
        <Route path="/ai-sales-messaging-engine" component={AISalesMessagingEngine} />
        <Route path="/services/ai-sales-messaging-engine" component={AISalesMessagingEngine} />
        <Route path="/multi-ai-studio" component={MultiAIStudio} />
        <Route path="/services/multi-ai-studio" component={MultiAIStudio} />

        {/* AI Growth Lab + Tools */}
        <Route path="/ai-growth-lab" component={AIGrowthLab} />
        <Route path="/tools/icp-scanner" component={ICPScanner} />
        <Route path="/agent/:agentSlug" component={AgentPage} />
        <Route path="/tools/website-roi" component={WebsiteROICalculator} />
        <Route path="/tools/chatbot-planner" component={AIChatbotPlanner} />
        <Route path="/tools/ai-chatbot-planner" component={AIChatbotPlanner} />
        <Route path="/tools/local-seo" component={LocalSEOGrowthPlan} />
        <Route path="/tools/local-seo-growth-plan" component={LocalSEOGrowthPlan} />
        <Route path="/tools/website-roi-calculator" component={WebsiteROICalculator} />
        <Route path="/tools/landing-page-builder" component={LandingPageBuilder} />
        <Route path="/tools/sales-email-generator" component={SalesEmailGenerator} />
        <Route path="/tools/ai-business-system-planner" component={AIBusinessSystemPlanner} />
        <Route path="/tools/lead-gen-agent-planner" component={LeadGenAgentPlanner} />
        <Route path="/tools/automation-roi-calculator" component={AutomationROICalculator} />
        <Route path="/tools/ai-phone-agent-planner" component={AIPhoneAgentPlanner} />
        <Route path="/tools/website-growth-audit" component={WebsiteGrowthAudit} />
        <Route path="/tools/follow-up-sequence-builder" component={FollowUpSequenceBuilder} />
        <Route path="/tools/lead-qualification-scorecard" component={LeadQualificationScorecard} />

        {/* High-Ticket Lead Gen */}
        <Route path="/mortgage-engine" component={MortgageEngine} />
        <Route path="/mortgage-lead-gen" component={MortgageLeadGen} />
        <Route path="/realtor-lead-gen" component={RealtorLeadGen} />
        <Route path="/high-ticket-verticals" component={HighTicketVerticals} />
        <Route path="/real-estate-engine" component={RealEstateEngine} />
        <Route path="/regen-med-engine" component={RegenMedEngine} />
        <Route path="/top-5-percent-engine" component={Top5PercentEngine} />
        <Route path="/icp-intelligence-sprint" component={ICPIntelligenceSprint} />

        {/* Growth Path Wizard */}
        <Route path="/find-your-path" component={GrowthPathWizard} />

        {/* Self-Serve Website Builder */}
        <Route path="/build" component={SiteBuilderWizard} />
        <Route path="/my-sites" component={MySites} />
        <Route path="/sites/:subdomain" component={SitePreview} />
        <Route path="/enhance/:siteId" component={SiteEnhancer} />
        <Route path="/editor/:siteId" component={SiteEditor} />

        {/* Product microsites */}
        <Route path="/siteup" component={SiteUp} />
        <Route path="/builderdesk" component={BuilderDesk} />
        <Route path="/investor" component={Investor} />
        <Route path="/investor-area" component={InvestorArea} />
        <Route path="/newsletter/issue-1" component={Newsletter1} />
        <Route path="/chamber" component={ChamberOfCommerce} />
        <Route path="/chamber-of-commerce" component={ChamberOfCommerce} />
        <Route path="/checkout/success" component={CheckoutSuccess} />
        <Route path="/checkout/cancel" component={CheckoutCancel} />
        <Route path="/crm" component={CRMPage} />

        {/* Audience-First Pages */}
        <Route path="/audience/:slug" component={(params: any) => <AudiencePage params={params} />} />
        <Route path="/audience/startup" component={() => <AudiencePage params={{ slug: 'startup' }} />} />
        <Route path="/audience/growth" component={() => <AudiencePage params={{ slug: 'growth' }} />} />
        <Route path="/audience/established" component={() => <AudiencePage params={{ slug: 'established' }} />} />
        <Route path="/audience/owner" component={() => <AudiencePage params={{ slug: 'owner' }} />} />
        <Route path="/audience/sales" component={() => <AudiencePage params={{ slug: 'sales' }} />} />
        <Route path="/audience/marketing" component={() => <AudiencePage params={{ slug: 'marketing' }} />} />
        <Route path="/audience/entrepreneur" component={() => <AudiencePage params={{ slug: 'entrepreneur' }} />} />
        <Route path="/audience/franchise" component={() => <AudiencePage params={{ slug: 'franchise' }} />} />
        <Route path="/audience/need-leads" component={() => <AudiencePage params={{ slug: 'need-leads' }} />} />
        <Route path="/audience/need-automation" component={() => <AudiencePage params={{ slug: 'need-automation' }} />} />
        {/* Sample Page Viewer & Agent Page */}
        <Route path="/sample-page/:slug" component={SamplePageViewer} />
        <Route path="/agent-page/:slug" component={AgentPage} />

        {/* Revenue Pages Hub — Demo Flow */}
        <Route path="/hub-demo" component={HubScanIntake} />
        <Route path="/hub-demo/scan" component={HubScanIntake} />
        <Route path="/hub-demo/results/:orderId" component={HubScanResults} />
        <Route path="/hub-demo/preview/:orderId" component={HubPagePreview} />
        <Route path="/hub-demo/checkout/:orderId" component={HubCheckout} />
        <Route path="/hub-demo/confirmation/:orderId" component={HubConfirmation} />
        <Route path="/hub-demo/portal/:orderId" component={HubCustomerPortal} />
        <Route path="/hub-admin" component={HubAdminDashboard} />

        {/* Website Builder Studio */}
        <Route path="/website-studio" component={WebsiteStudio} />
        <Route path="/diy-website-builder" component={DIYWebsiteBuilder} />
        <Route path="/revenue-page-hub" component={RevenuePageHub} />
        <Route path="/ai-lead-generation-tool" component={AILeadGenTool} />
        <Route path="/avery-ai" component={AveryAI} />
        <Route path="/plain-english-guide" component={PlainEnglishGuide} />
        <Route path="/small-business" component={SmallBusinessLanding} />
        <Route path="/saas-licensing" component={SaaSLicensing} />
        <Route path="/alma-ai-tech" component={AveryAITech} />
        <Route path="/deck-builder" component={DeckBuilder} />
        <Route path="/how-more-pages-grow-traffic" component={HowMorePagesGrowTraffic} />
        <Route path="/loyalty-iq" component={LoyaltyIQ} />

        {/* Commission Tracking */}
        <Route path="/commissions/calculator" component={CommissionCalculator} />
        <Route path="/commissions/dashboard" component={CommissionsDashboard} />

        {/* Public Hub Viewer */}
        <Route path="/hub/:slug/:audience" component={HubPublicPage} />
        <Route path="/hub/:slug" component={HubPublicIndex} />

        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

// === Routes where the TikTok 24-Hour Audience Revenue Engine™ Blowout funnel runs ===
// Paste #4 forbids the Alma AI chatbot, the global scan drawer, AND any
// other-page links on these routes — the buyer must only see the funnel itself.
const TIKTOK_FUNNEL_ROUTES = [
  '/tiktok-audience-revenue-engine',
  '/audience-revenue-engine-welcome',
];

function isTiktokFunnelRoute(pathname: string): boolean {
  return TIKTOK_FUNNEL_ROUTES.includes(pathname);
}

/** The internal people portal renders its own shell — no public widgets. */
function isPortalRoute(pathname: string): boolean {
  return (
    pathname === "/team" ||
    pathname.startsWith("/team/") ||
    pathname.startsWith("/s/") || // prospect-facing collateral share pages
    pathname.startsWith("/k/") // prospect-facing sales kit pages
  );
}

function GlobalScanDrawer() {
  const [location] = useLocation();
  const { isOpen, closeScan } = useScan();
  if (isPortalRoute(location)) return null;
  // Version C staging has its own scan form on the page — hide the live ScanDrawer.
  if (location.startsWith('/audience-revenue-system-preview')) return null;
  if (location.startsWith('/audience-revenue-partners-preview')) return null;
  // TikTok funnel pages must not show any other forms or distractions.
  if (isTiktokFunnelRoute(location)) return null;
  return <ScanDrawer open={isOpen} onClose={closeScan} />;
}

function ChatWidget() {
  const [location] = useLocation();
  if (isPortalRoute(location)) return null;
  // Version C staging is fully self-contained — no global chat agent.
  if (location.startsWith('/audience-revenue-system-preview')) return null;
  if (location.startsWith('/audience-revenue-partners-preview')) return null;
  // TikTok funnel package explicitly excludes a chatbot (paste #4 rule).
  if (isTiktokFunnelRoute(location)) return null;
  const isAveryPage = location === '/avery-ai';
  return isAveryPage ? <AveryAgent /> : <ScottAgent />;
}

function GlobalStickyCTABar() {
  const [location] = useLocation();
  if (isPortalRoute(location)) return null;
  // Version C staging has its own MobileStickyCTA — hide the live one.
  if (location.startsWith('/audience-revenue-system-preview')) return null;
  if (location.startsWith('/audience-revenue-partners-preview')) return null;
  // TikTok funnel renders its own sticky CTA inside the page.
  if (isTiktokFunnelRoute(location)) return null;
  return <StickyCTABar />;
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <ScanProvider>
            <SiteLayout>
              <Router />
            </SiteLayout>
            <ChatWidget />
            <GlobalScanDrawer />
            <GlobalStickyCTABar />
          </ScanProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
