import { NgModule, inject } from '@angular/core';
import { Router, RouterModule, Routes, UrlMatchResult, UrlSegment } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { AboutusComponent } from './pages/aboutus/aboutus.component';
import { HealthinsuranceComponent } from './pages/healthinsurance/healthinsurance.component';
import { TerminsuranceComponent } from './pages/terminsurance/terminsurance.component';
import { MotorinsuranceComponent } from './pages/motorinsurance/motorinsurance.component';
import { MarketlinkedplansComponent } from './pages/marketlinkedplans/marketlinkedplans.component';
import { GuaranteedinvestmentplansComponent } from './pages/guaranteedinvestmentplans/guaranteedinvestmentplans.component';
import { GeneralinsuranceComponent } from './pages/generalinsurance/generalinsurance.component';
import { ClaimsupportComponent } from './pages/claimsupport/claimsupport.component';
import { PartnerprogramComponent } from './pages/partnerprogram/partnerprogram.component';
import { CareersComponent } from './pages/careers/careers.component';
import { PrivacypolicyComponent } from './pages/privacypolicy/privacypolicy.component';
import { BranchComponent } from './shared/branch/branch.component';
import { KnowledgebaseComponent } from './pages/knowledgebase/knowledgebase.component';
import { RegulatorydisclosuresComponent } from './pages/regulatorydisclosures/regulatorydisclosures.component';
import { CriticalillnessplansComponent } from './pages/criticalillnessplans/criticalillnessplans.component';
import { PersonalaccidentplansComponent } from './pages/personalaccidentplans/personalaccidentplans.component';
import { PetinsuranceComponent } from './pages/petinsurance/petinsurance.component';
import { FireinsuranceComponent } from './pages/fireinsurance/fireinsurance.component';
import { CorporateinsuranceComponent } from './pages/corporateinsurance/corporateinsurance.component';
import { EmployeremployeeinsuranceComponent } from './pages/employeremployeeinsurance/employeremployeeinsurance.component';
import { TermsconditionsComponent } from './pages/termsconditions/termsconditions.component';
import { MyaccountComponent } from './pages/myaccount/myaccount.component';
import { authGuard } from './services/auth.guard';
import { ServicesupportComponent } from './pages/servicesupport/servicesupport.component';
import { GrievanceredressalComponent } from './pages/grievanceredressal/grievanceredressal.component';
import { CalculatorspageComponent } from './pages/calculatorspage/calculatorspage.component';
import { ContactusComponent } from './pages/contactus/contactus.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { BlogListComponent } from './pages/blog/blog-list.component';
import { BlogPostComponent } from './pages/blog/blog-post/blog-post.component';
import { BLOG_POSTS } from './pages/blog/blog.data';

/** Old site's /service and /Service/<service>/<insurer> URLs (any case). */
export function oldServiceMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  return segments.length && segments[0].path.toLowerCase() === 'service' ? { consumed: segments } : null;
}

/** Per-route SEO metadata, applied by SeoService (title, description, self-referencing canonical, og:*). */
const seo = (title: string, description: string, noindex = false, keywords?: string) => ({ seo: { title, description, noindex, keywords } });

/** One route per blog post, built from blog.data.ts (own title, description and canonical per post). */
const blogRoutes: Routes = BLOG_POSTS.map(p => ({
  path: 'blog/' + p.slug,
  component: BlogPostComponent,
  data: { slug: p.slug, ...seo(p.metaTitle, p.metaDescription, false, p.keywords) }
}));

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about-us', component: AboutusComponent, data: seo('About Us: Our Story, Mission & Team | OneInsure', 'Learn about OneInsure, an IRDAI-registered insurance broker helping millions compare and buy health, term life, motor and investment plans from 40+ insurers online.', false, 'about oneinsure, oneinsure insurance broker, insurance broker in india, about us') },
  { path: 'health-insurance-plans', component: HealthinsuranceComponent, data: seo('Health Insurance: Compare Plans for Family | OneInsure', 'Compare health insurance plans for family and individuals from 40+ insurers. Find the best health insurance in India and buy or renew online.', false, 'health insurance, care health insurance, health insurance plans, health insurance plans for family, best health insurance in india') },
  { path: 'term-life-insurance', component: TerminsuranceComponent, data: seo('Term Life Insurance: Compare Best Plans Online | OneInsure', 'Compare term life insurance plans and policies from top insurers. Find the best term life insurance in India with high cover at low premiums.', false, 'term life insurance, term life insurance plan, term life insurance policy, best term life insurance, best term life insurance in india') },
  { path: 'motor-insurance', component: MotorinsuranceComponent, data: seo('Motor Insurance: Buy & Renew Car, Bike Policy | OneInsure', 'Compare motor insurance policies for car and bike. Buy or complete motor insurance renewal online from the best insurers in India with OneInsure.', false, 'motor insurance, general motor insurance, motor insurance policy, motor insurance renewal, best motor insurance company in india') },
  { path: 'market-linked-plans', component: MarketlinkedplansComponent, data: seo('Market Linked Plans: Compare Equity ULIPs | OneInsure', 'Compare market linked plans, including equity market linked plans with capital guarantee, from leading insurers and invest online with OneInsure.', false, 'market linked plans, market linked plans with capital guarantee, equity market linked plans') },
  { path: 'guaranteed-investment-plans', component: GuaranteedinvestmentplansComponent, data: seo('Investment Plans: Best SIP & Guaranteed Plans | OneInsure', 'Compare the best investment plans in India, including SIP investment plans and guaranteed return plans, from top insurers with OneInsure.', false, 'investment plans, sip investment plans, best investment plans, investment plans in india') },
  { path: 'general-insurance', component: GeneralinsuranceComponent, data: seo('Travel & Home Insurance: Compare Plans Online | OneInsure', 'Compare travel insurance, home insurance and more. Get international travel cover and home insurance quotes from the best insurers in India.', false, 'travel insurance, best travel insurance, travel insurance online, international travel insurance, best travel insurance companies, home insurance, home insurance policy, home insurance companies, home insurance quotes, best home insurance in india') },
  { path: 'insurance-claim-support', component: ClaimsupportComponent, data: seo('Insurance Claim Support: File & Track Claims | OneInsure', "Get help filing and tracking health, motor and life insurance claims with OneInsure's claim support team.") },
  { path: 'service-support', component: ServicesupportComponent, data: seo('Insurance Service Support: Policy Help | OneInsure', 'Get help with policy renewals, endorsements, documents and other insurance service requests from OneInsure.') },
  { matcher: oldServiceMatcher, redirectTo: 'service-support' },
  { path: 'grievance-redressal', component: GrievanceredressalComponent, data: seo('Grievance Redressal | OneInsure', 'Raise a complaint or grievance with OneInsure and learn how we resolve it.') },
  { path: 'calculators', component: CalculatorspageComponent, data: seo('Insurance Calculators: Premium & Cover Tools | OneInsure', 'Use free insurance calculators to estimate premiums, cover and returns before you buy.') },
  { path: 'contact-us', component: ContactusComponent, data: seo('Contact Us | OneInsure', 'Contact OneInsure for help buying, renewing or claiming insurance. Call, email or request a callback.') },
  // OneInsure AI (ai.oneinsure.com) links here for 'Talk to an advisor': send it to the callback section.
  { path: 'assistance/talk-to-an-advisor', redirectTo: () => inject(Router).createUrlTree(['/'], { fragment: 'consult' }) },
  { path: 'partner-program', component: PartnerprogramComponent, data: seo('Become an Insurance Partner (POSP) | OneInsure', 'Join the OneInsure partner program and sell insurance from 40+ insurers with training and support.') },
  { path: 'career-opportunities', component: CareersComponent, data: seo('Careers at OneInsure | Open Roles', 'Explore open roles and build your career with OneInsure.') },
  { path: 'privacy-policy', component: PrivacypolicyComponent, data: seo('Privacy Policy | OneInsure', 'Read how OneInsure collects, uses and protects your personal information.') },
  { path: 'knowledge-base', component: KnowledgebaseComponent, data: seo('Insurance Knowledge Base: Guides & Articles | OneInsure', 'Read guides and articles on health, term, motor and investment insurance from OneInsure.') },
  { path: 'terms-conditions', component: TermsconditionsComponent, data: seo('Terms & Conditions | OneInsure', 'Read the terms and conditions of using the OneInsure website and services.') },
  { path: 'my-account', component: MyaccountComponent, canActivate: [authGuard], data: seo('My Account | OneInsure', 'Manage your OneInsure policies and claims.', true) },
  { path: 'my-account/:tab', component: MyaccountComponent, canActivate: [authGuard], data: seo('My Account | OneInsure', 'Manage your OneInsure policies and claims.', true) },
  { path: 'regulatory-disclosures', component: RegulatorydisclosuresComponent, data: seo('Regulatory Disclosures | OneInsure', "View OneInsure's IRDAI registration details and regulatory disclosures.") },
  { path: 'critical-illness-plans', component: CriticalillnessplansComponent, data: seo('Critical Illness Plans: Compare Best Plans Online | OneInsure', 'Compare critical illness plans in India that pay a lump sum on diagnosis. Find and buy the best critical illness plans online with OneInsure.', false, 'critical illness plans, critical illness plans in india, online critical illness plans, best critical illness plans') },
  { path: 'personal-accident-insurance', component: PersonalaccidentplansComponent, data: seo('Personal Accident Insurance: Compare Best Cover | OneInsure', 'Compare personal accident insurance policies covering injury, disability and accidental death. Choose the best cover online with OneInsure.', false, 'personal accident insurance, personal accident insurance policy, personal accident insurance cover, best personal accident insurance') },
  { path: 'pet-insurance', component: PetinsuranceComponent, data: seo('Pet Insurance: Best Cover for Dogs & Cats | OneInsure', 'Compare affordable pet insurance in India for dogs and cats. Cover vet bills and care with the best pet insurance companies via OneInsure.', false, 'pet insurance, best pet insurance companies, pet insurance in india, pet insurance for dogs, pet insurance for cats, affordable pet insurance') },
  { path: 'fire-insurance', component: FireinsuranceComponent, data: seo('Fire Insurance: Policy for Home & Business | OneInsure', 'Get a fire insurance policy for your home, shop or business. Know the types of fire insurance and claim support with OneInsure.', false, 'fire insurance, fire insurance policy, types of fire insurance, fire insurance claim') },
  { path: 'corporate-insurance', component: CorporateinsuranceComponent, data: seo('Corporate Insurance: Policy for Employees | OneInsure', 'Corporate insurance policy for employees and businesses: group health, liability and property cover from top insurers, with OneInsure as your agent.', false, 'corporate insurance, corporate insurance policy, corporate insurance for employees, corporate insurance policy for employees, corporate insurance agent, corporate insurance company') },
  { path: 'employer-employee-insurance', component: EmployeremployeeinsuranceComponent, data: seo('Employer Employee Insurance: Benefits & Schemes | OneInsure', 'Explore employer employee insurance schemes and benefits: group health and employee cover for businesses of every size with OneInsure.', false, 'employer employee insurance, employer employee insurance benefits, employer employee insurance scheme') },
  // Full branch-finder page. `branchPage: true` puts BranchComponent into page mode.
  { path: 'branch-locator', component: BranchComponent, data: { branchPage: true, ...seo('Branch Locator: Find a OneInsure Branch Near You', 'Find the nearest OneInsure branch and contact details.') } },
  { path: 'blog', component: BlogListComponent, data: seo('Insurance Blog: Guides on Health, Term & Motor | OneInsure', 'Insurance guides from OneInsure: how to choose a health plan, compare cover, waiting periods and room rent, and file cashless or reimbursement claims.', false, 'insurance blog, health insurance blog, insurance guides, health insurance claim process, how to choose health insurance') },
  ...blogRoutes,
  { path: '**', component: NotfoundComponent, data: seo('Page Not Found | OneInsure', 'The page you are looking for does not exist.', true) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', scrollOffset: [0, 96] })],
  exports: [RouterModule]
})
export class AppRoutingModule { }