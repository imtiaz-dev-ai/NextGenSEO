import React, { useState, lazy, Suspense, useMemo, useCallback, useEffect } from 'react';
import { useNavigate, useLocation, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollReveal from './components/ScrollReveal';
import BlogPageNew, { BlogPostBySlug } from './components/BlogPageNew';
const ScrollProgress = lazy(() => import('./components/ScrollProgress'));
const ParticleBackground = lazy(() => import('./components/ParticleBackground'));
const FloatingActionButton = lazy(() => import('./components/FloatingActionButton'));
import { ThemeProvider } from './components/ThemeToggle';
import {
  SEOAuditTool, KeywordLabTool, ContentWriterTool,
  CompetitorIntelTool, AIExpertChatTool
} from './components/Tools';
import { AppRoute } from './types';

const Testimonials = lazy(() => import('./components/Testimonials'));
const CaseStudies = lazy(() => import('./components/CaseStudies'));
const Pricing = lazy(() => import('./components/Pricing'));
const Newsletter = lazy(() => import('./components/Newsletter'));
const FAQ = lazy(() => import('./components/FAQ'));
const BeforeAfter = lazy(() => import('./components/BeforeAfter'));
const Team = lazy(() => import('./components/Team'));
const DashboardPreview = lazy(() => import('./components/DashboardPreview'));
const InteractiveServices = lazy(() => import('./components/InteractiveServices'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const ClientsCarousel = lazy(() => import('./components/ClientsCarousel'));

const LinkBuildingServices = lazy(() => import('./components/LinkBuildingServices'));
const AnimatedStats = lazy(() => import('./components/AnimatedStats'));
const Community = lazy(() => import('./components/Community'));

const PageLoader = () => (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020617]">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse"></div>
      </div>
    </div>
  </div>
);

// Always start at the top: on reload and on every route change.
const ScrollReset = ({ route }: { route: string }) => {
  const jump = React.useCallback(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Route change -> scroll to top once new content renders.
  useEffect(() => {
    jump();
    const t = setTimeout(jump, 60);
    return () => clearTimeout(t);
  }, [route, jump]);

  // Mount -> keep re-asserting while lazy chunks expand the document height.
  useEffect(() => {
    try {
      if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    } catch { /* no-op */ }
    jump();
    const timers = [100, 300, 700].map(t => setTimeout(jump, t));
    return () => timers.forEach(clearTimeout);
  }, [jump]);

  return null;
};

import {
  PencilIcon, LinkIcon, CogIcon, SparklesIcon, TagIcon, DocumentIcon,
  ArrowsIcon, CheckIcon, BoltIcon, CodeIcon, ServerIcon, LockIcon,
  MagnifyingGlassIcon, BeakerIcon, MapIcon, RocketIcon, ChipIcon,
  LightbulbIcon, MegaphoneIcon, ChartIcon, GlobeIcon, PhotoIcon,
  UsersIcon, QueueIcon, CursorIcon, PhoneIcon
} from './utils/icons';
const SvgIcon = React.memo(({ path, className = "w-5 h-5" }: { path: string; className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d={path} /></svg>
));

const SERVICE_ONPAGE_FEATURES = [
  { icon: 'tag', title: "Keyword Optimization Strategy", desc: "AI-driven semantic keyword placement and search intent alignment." },
  { icon: 'document', title: "Meta Tags & Title Tags", desc: "CTR-focused title and meta description optimization for Google." },
  { icon: 'arrows', title: "Internal Linking Strategy", desc: "Building powerful site silos to distribute authority and improve rankings." },
  { icon: 'check', title: "On-Page SEO Audit", desc: "Complete analysis and improvement of page-level SEO factors." },
  { icon: 'queue', title: "Heading Structure Optimization", desc: "H1-H6 hierarchy implementation for better crawling and rankings." },
  { icon: 'cursor', title: "User Experience & SEO", desc: "Matching content intent with user behavior for higher rankings and conversions." }
];

const SERVICE_OFFPAGE_FEATURES = [
  { icon: 'link', title: "Professional Link Building", desc: "Quality-vetted backlinks from Tier 1 industry authoritative websites." },
  { icon: 'megaphone', title: "Digital PR & Outreach", desc: "Earning brand mentions and backlinks from high-authority news outlets." },
  { icon: 'chart', title: "Backlink Gap Analysis", desc: "Analyzing competitor backlink profiles and reclaiming lost link equity." },
  { icon: 'globe', title: "Social Media & SEO", desc: "Amplifying content reach across social networks for domain authority." },
  { icon: 'photo', title: "Content Assets for Links", desc: "Creating linkable infographics, case studies, and data resources." },
  { icon: 'users', title: "Competitor Link Strategy", desc: "Reverse-engineering and beating competitor link profiles." }
];

const SERVICE_TECHNICAL_FEATURES = [
  { icon: 'bolt', title: "Core Web Vitals Optimization", desc: "LCP, CLS, and FID optimization for Google's ranking factors." },
  { icon: 'code', title: "JavaScript & SEO", desc: "Ensuring dynamic and React content is properly rendered and indexed by Google." },
  { icon: 'server', title: "Crawl Budget & Indexation", desc: "Directing search bot crawlers to your most valuable pages efficiently." },
  { icon: 'lock', title: "HTTPS & Security", desc: "SSL certificates and server-side security protocols for trust ranking." },
  { icon: 'magnifying-glass', title: "Schema Markup Implementation", desc: "Advanced JSON-LD structured data for Rich Snippets and SERP enhancements." },
  { icon: 'phone', title: "Mobile SEO & Responsiveness", desc: "Mobile-first indexing compliance and flawless responsive design." }
];

const SERVICE_AI_FEATURES = [
  { icon: 'beaker', title: "Predictive Analytics", desc: "Forecasting seasonal search shifts with AI." },
  { icon: 'map', title: "Semantic Mapping", desc: "Mapping topic clusters using NLP logic." },
  { icon: 'rocket', title: "Automated Insights", desc: "Real-time auditing of millions of data points." },
  { icon: 'chip', title: "AI Content Studio", desc: "Generating high-authority drafts for scale." },
  { icon: 'chart', title: "SERP Simulations", desc: "Testing ranking changes in a sandbox environment." },
  { icon: 'lightbulb', title: "Personalized Outreach", desc: "AI-enhanced communication for better link success." }
];

const ICON_MAP: Record<string, React.ReactNode> = {
  'tag': <TagIcon className="w-8 h-8 text-purple-400" />,
  'document': <DocumentIcon className="w-8 h-8 text-purple-400" />,
  'arrows': <ArrowsIcon className="w-8 h-8 text-purple-400" />,
  'check': <CheckIcon className="w-8 h-8 text-purple-400" />,
  'queue': <QueueIcon className="w-8 h-8 text-purple-400" />,
  'cursor': <CursorIcon className="w-8 h-8 text-purple-400" />,
  'link': <LinkIcon className="w-8 h-8 text-purple-400" />,
  'megaphone': <MegaphoneIcon className="w-8 h-8 text-purple-400" />,
  'chart': <ChartIcon className="w-8 h-8 text-purple-400" />,
  'globe': <GlobeIcon className="w-8 h-8 text-purple-400" />,
  'photo': <PhotoIcon className="w-8 h-8 text-purple-400" />,
  'users': <UsersIcon className="w-8 h-8 text-purple-400" />,
  'bolt': <BoltIcon className="w-8 h-8 text-purple-400" />,
  'code': <CodeIcon className="w-8 h-8 text-purple-400" />,
  'server': <ServerIcon className="w-8 h-8 text-purple-400" />,
  'lock': <LockIcon className="w-8 h-8 text-purple-400" />,
  'magnifying-glass': <MagnifyingGlassIcon className="w-8 h-8 text-purple-400" />,
  'phone': <PhoneIcon className="w-8 h-8 text-purple-400" />,
  'beaker': <BeakerIcon className="w-8 h-8 text-purple-400" />,
  'map': <MapIcon className="w-8 h-8 text-purple-400" />,
  'rocket': <RocketIcon className="w-8 h-8 text-purple-400" />,
  'chip': <ChipIcon className="w-8 h-8 text-purple-400" />,
  'lightbulb': <LightbulbIcon className="w-8 h-8 text-purple-400" />,
};

const SAMPLE_CASES = [
  { id: "case1", client: "EcoShop Online", industry: "E-commerce", challenge: "New online store with zero organic traffic and no backlinks", trafficGrowth: "+720%", keywordsRanked: "+540", revenueIncrease: "+680%", duration: "9 months", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80", color: "emerald" },
  { id: "case2", client: "LegalPro Services", industry: "Legal Services", challenge: "High competition in legal niche, poor local SEO rankings", trafficGrowth: "+490%", keywordsRanked: "+360", revenueIncrease: "+520%", duration: "8 months", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80", color: "blue" },
  { id: "case3", client: "TravelHub Agency", industry: "Travel & Tourism", challenge: "Seasonal traffic drops, weak content strategy, low engagement", trafficGrowth: "+580%", keywordsRanked: "+410", revenueIncrease: "+640%", duration: "7 months", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", color: "cyan" },
  { id: "case4", client: "MediCare Plus", industry: "Healthcare", challenge: "Strict compliance requirements, low domain authority, poor mobile SEO", trafficGrowth: "+650%", keywordsRanked: "+480", revenueIncrease: "+710%", duration: "10 months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", color: "pink" },
  { id: "case5", client: "TechStartup Pro", industry: "SaaS Technology", challenge: "Zero brand awareness, competing with established players, no organic presence", trafficGrowth: "+890%", keywordsRanked: "+620", revenueIncrease: "+850%", duration: "12 months", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80", color: "purple" },
  { id: "case6", client: "FoodieHub Restaurant", industry: "Food & Hospitality", challenge: "Poor local visibility, not showing in Google Maps, low online orders", trafficGrowth: "+760%", keywordsRanked: "+510", revenueIncrease: "+820%", duration: "6 months", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", color: "emerald" }
];

const SAMPLE_TEAM_MEMBERS = [
  { id: "team1", name: "Sarah Johnson", role: "Content Strategist", bio: "Expert in SEO content creation with 8+ years experience in digital marketing", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { id: "team2", name: "David Chen", role: "Technical SEO Lead", bio: "Specializes in Core Web Vitals optimization and technical audits", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", linkedin: "https://linkedin.com", twitter: "" },
  { id: "team3", name: "Emily Rodriguez", role: "Link Building Manager", bio: "Built 10,000+ high-quality backlinks for Fortune 500 companies", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80", linkedin: "https://linkedin.com", twitter: "https://twitter.com" }
];

const SAMPLE_MARKETPLACE_LISTINGS = [
  { id: 'ml1', domain: 'techcrunch.com', dr: 92, traffic: '180K', niche: 'Technology', price: 850 },
  { id: 'ml2', domain: 'healthline.com', dr: 88, traffic: '220K', niche: 'Health', price: 750 },
  { id: 'ml3', domain: 'forbes.com', dr: 94, traffic: '310K', niche: 'Finance', price: 1200 },
  { id: 'ml4', domain: 'hubspot.com', dr: 85, traffic: '95K', niche: 'Marketing', price: 650 },
  { id: 'ml5', domain: 'shopify.com', dr: 91, traffic: '140K', niche: 'E-commerce', price: 900 },
];

const ServicePage = React.memo(({ title, description, features, benefits, route, setRoute, icon }: any) => (
  <div className="pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
    <div className="mb-12 sm:mb-20 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 items-center">
        <div className="flex-1 w-full">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto lg:mx-0">
            {icon}
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 leading-tight text-center lg:text-left">{title} <span className="gradient-text">Service</span></h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed text-center lg:text-left">{description}</p>
        </div>
        <div className="flex-1 w-full">
          <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-purple-500/20">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {[{v:"300%+",l:"Avg Growth"},{v:"6-12",l:"Months"},{v:"100%",l:"White-Hat"},{v:"24/7",l:"Support"}].map((s,i)=>(
                <div key={i} className="text-center"><div className="text-4xl font-black gradient-text mb-2">{s.v}</div><div className="text-slate-400 text-sm font-bold">{s.l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 mb-12 sm:mb-20">
      {features.map((f: any, i: number) => (
        <div key={i} className="glass p-4 sm:p-8 rounded-xl sm:rounded-3xl border-white/5 hover:border-purple-500/30 transition-all hover:-translate-y-2 group hover-lift">
          <div className="w-10 h-10 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-6 group-hover:scale-110 transition-transform">
            {ICON_MAP[f.icon] || <TagIcon className="w-8 h-8 text-purple-400" />}
          </div>
          <h3 className="text-sm sm:text-xl font-bold mb-2 sm:mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-colors leading-tight">{f.title}</h3>
          <p className="text-slate-400 leading-relaxed text-xs sm:text-sm hidden sm:block">{f.desc}</p>
        </div>
      ))}
    </div>
    <div className="glass p-8 sm:p-12 rounded-2xl sm:rounded-[3rem] border-purple-500/20 bg-purple-500/[0.02] text-center">
      <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">Drive Real Growth with NextGen SEO</h2>
      <p className="text-slate-400 mb-6 sm:mb-10 max-w-2xl mx-auto text-sm sm:text-base">{benefits}</p>
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
        <button onClick={() => { setRoute(AppRoute.CONTACT); }} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-8 sm:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg shadow-xl shadow-purple-500/20 transition-all w-full sm:w-auto">Start Your Project</button>
        <button onClick={() => { setRoute(AppRoute.CONTACT); }} className="glass px-8 sm:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg hover:bg-white/5 transition-all w-full sm:w-auto">Get a Consultation</button>
      </div>
    </div>
  </div>
));

const AboutPage = ({ setCurrentRoute }: { setCurrentRoute: (route: AppRoute) => void }) => (
  <div className="pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
    <div className="text-center mb-12 sm:mb-16 md:mb-20">
      <div className="inline-block px-4 sm:px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-xs font-black uppercase mb-4 sm:mb-6">About NextGen SEO</div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 sm:mb-6">Professional <span className="gradient-text">SEO Services</span> Agency</h1>
      <p className="text-xs sm:text-sm md:text-base lg:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">Leading SEO agency providing expert SEO services, professional link building services, and SEO consultants. Trusted by 200+ businesses worldwide.</p>
    </div>

    <div className="mb-10 sm:mb-16">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start mb-4">
          <div className="relative shrink-0 w-full sm:w-[240px] sm:h-[300px] md:w-[340px] md:h-[420px] h-[220px]">
            <img
              src="/pics/New%20folder/Tayyab.webp"
              alt="Tayyab Mehmood - Founder and CEO of NextGen SEO Agency"
              width="400" height="400"
              loading="lazy" decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-top rounded-2xl border-2 border-purple-500/30"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-[10px] sm:text-xs font-black uppercase mb-3">Founder &amp; CEO</div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3"><span className="gradient-text">Tayyab Mehmood</span></h2>
            <p className="text-sm sm:text-base md:text-xl text-slate-400 leading-relaxed">Tayyab Mehmood is a seasoned <strong className="text-slate-200">SEO expert and consultant</strong> with 10+ years of hands-on experience in <strong className="text-slate-200">search engine optimization</strong>, <strong className="text-slate-200">professional link building</strong>, and <strong className="text-slate-200">technical SEO</strong>. He founded NextGen SEO Agency to deliver <strong className="text-slate-200">affordable SEO services</strong> that help small businesses and startups dominate Google search results.</p>
            <p className="text-xs sm:text-sm md:text-base text-slate-400 leading-relaxed mt-3 hidden sm:block">His expertise covers <strong className="text-slate-200">on-page SEO optimization</strong>, <strong className="text-slate-200">white-hat link building</strong>, <strong className="text-slate-200">local SEO</strong>, <strong className="text-slate-200">keyword research</strong>, and <strong className="text-slate-200">content marketing strategies</strong>. Under his leadership, NextGen SEO has helped 200+ businesses achieve 300%+ organic traffic growth, higher Google rankings, and measurable ROI — making it one of the most trusted <strong className="text-slate-200">SEO agencies</strong> worldwide.</p>
          </div>
        </div>
        <div className="flex gap-2 mt-2">
          {[{ href: 'https://www.linkedin.com/company/nextgenseo-official/', label: 'LinkedIn', hover: 'hover:bg-blue-600', path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
            { href: 'https://x.com/next_genseo', label: 'Twitter', hover: 'hover:bg-sky-500', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
            { href: 'https://www.instagram.com/tayyab_backlinks?igsh=cnQ1cXF0OGV0cnBt', label: 'Instagram', hover: 'hover:bg-pink-600', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' }].map((social, i) => (
            <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 ${social.hover} transition-all flex items-center justify-center`}>
              <SvgIcon path={social.path} />
            </a>
          ))}
        </div>
    </div>

    {/* Vision / Promise / Approach */}
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-16">
      <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-purple-500/20 hover-lift">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
        </div>
        <h3 className="text-lg sm:text-xl font-black mb-2">Our Vision</h3>
        <p className="text-sm text-slate-400 leading-relaxed">To become the best SEO agency by delivering affordable, transparent, and results-driven SEO services that empower small businesses to dominate Google search results.</p>
      </div>
      <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-amber-500/20 hover-lift">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
        <h3 className="text-lg sm:text-xl font-black mb-2">Our Promise</h3>
        <p className="text-sm text-slate-400 leading-relaxed">Affordable SEO packages with complete transparency in reporting and a relentless focus on ROI. We don't just improve rankings—we help your business grow.</p>
      </div>
      <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-emerald-500/20 hover-lift">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <h3 className="text-lg sm:text-xl font-black mb-2">Our Approach</h3>
        <p className="text-sm text-slate-400 leading-relaxed">Data-driven SEO strategies combined with expert link building and local SEO. Every campaign is custom-built for your unique business goals and budget.</p>
      </div>
      <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-pink-500/20 hover-lift">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
        </div>
        <h3 className="text-lg sm:text-xl font-black mb-2">Our Values</h3>
        <p className="text-sm text-slate-400 leading-relaxed">Integrity, transparency, and client success drive everything we do. We treat every business like our own and never compromise on quality.</p>
      </div>
    </div>

    <div className="mb-10 sm:mb-16">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 text-center">Why Choose <span className="gradient-text">NextGen SEO</span></h2>
      <p className="text-center text-slate-400 mb-8 sm:mb-12 md:mb-16 max-w-2xl mx-auto text-sm sm:text-base px-4">We're not just another SEO agency. Here's what sets us apart.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {[{ value: '200+', title: 'Happy Clients', desc: 'Businesses trust us worldwide' },
          { value: '300%', title: 'Avg Growth', desc: 'Organic traffic increase' },
          { value: '10+', title: 'Years Experience', desc: 'Industry expertise' },
          { value: '24/7', title: 'Support', desc: 'Always here for you' }].map((stat, i) => (
          <div key={i} className="glass p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl text-center hover-lift">
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black gradient-text mb-2 sm:mb-3 md:mb-4">{stat.value}</div>
            <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-black mb-1 sm:mb-2">{stat.title}</h3>
            <p className="text-slate-400 text-xs sm:text-sm">{stat.desc}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="mb-10 sm:mb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
        <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover-lift">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-3 sm:mb-4">Affordable SEO</h3>
          <p className="text-sm sm:text-base text-slate-400">Budget-friendly SEO packages designed for small businesses. Get professional SEO services without breaking the bank.</p>
        </div>
        <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover-lift">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-3 sm:mb-4">Expert Team</h3>
          <p className="text-sm sm:text-base text-slate-400">SEO experts, link building specialists, and content marketers working together to boost your Google rankings.</p>
        </div>
        <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover-lift">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-3 sm:mb-4">Proven Results</h3>
          <p className="text-sm sm:text-base text-slate-400">200+ businesses trust us for their SEO needs. Real rankings, real traffic, real growth for your business.</p>
        </div>
        <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover-lift">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-3 sm:mb-4">Transparent Reporting</h3>
          <p className="text-sm sm:text-base text-slate-400">Clear, detailed monthly reports showing rankings, traffic growth, and ROI. No hidden metrics, full accountability.</p>
        </div>
      </div>
    </div>

    <div className="glass p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl md:rounded-[3rem] border-purple-500/20 bg-purple-500/[0.02] text-center">
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black mb-4 sm:mb-6">Ready to Transform Your Business?</h2>
      <p className="text-slate-400 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-4">Join 200+ companies that trust NextGen SEO for their organic growth strategy.</p>
      <button onClick={() => { setCurrentRoute(AppRoute.CONTACT); }} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-6 sm:px-8 md:px-10 lg:px-12 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base md:text-lg lg:text-xl shadow-xl shadow-purple-500/20 transition-all">Get Started Today</button>
    </div>
  </div>
);

const ContactPage = ({ setCurrentRoute }: { setCurrentRoute: (route: AppRoute) => void }) => {
  const [formData, setFormData] = React.useState({ name: '', email: '', service: '', message: '' });

  const handleGmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.name.trim() || !formData.message.trim()) return;

    const subject = formData.service ? `${formData.service} - Inquiry from ${formData.name}` : `Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n${formData.service ? `Service: ${formData.service}\n` : ''}\nMessage:\n${formData.message}`;
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=nextgenseotool@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
    
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-block px-4 sm:px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-xs font-black uppercase mb-4 sm:mb-6">Get In Touch</div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 sm:mb-6">Contact NextGen SEO Agency — <span className="gradient-text">Get a Free SEO Consultation</span></h1>
          <p className="text-slate-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto leading-relaxed">Connect with Tayyab Mehmood's expert SEO team to discuss affordable SEO services, professional link building, and local SEO strategies for your business. Whether you need <button onClick={() => { setCurrentRoute(AppRoute.SERVICE_ONPAGE); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">on-page SEO</button>, <button onClick={() => { setCurrentRoute(AppRoute.SERVICE_TECHNICAL); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">technical SEO</button>, or <button onClick={() => { setCurrentRoute(AppRoute.SERVICE_OFFPAGE); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">link building services</button>, we're here to help you rank higher on Google.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 sm:mb-14 text-center">
          <div className="glass p-5 rounded-2xl border-purple-500/20">
            <div className="text-3xl font-black gradient-text mb-1">200+</div>
            <p className="text-slate-400 text-sm">Businesses helped to grow organic traffic through proven SEO strategies.</p>
          </div>
          <div className="glass p-5 rounded-2xl border-pink-500/20">
            <div className="text-3xl font-black gradient-text mb-1">300%+</div>
            <p className="text-slate-400 text-sm">Average organic traffic growth delivered to our SEO clients worldwide.</p>
          </div>
          <div className="glass p-5 rounded-2xl border-amber-500/20">
            <div className="text-3xl font-black gradient-text mb-1">24h</div>
            <p className="text-slate-400 text-sm">Response time guaranteed. We reply to every inquiry within 24 hours.</p>
          </div>
        </div>

        <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto mb-10 leading-relaxed text-center">
          Not sure which service is right for you? Browse our <button onClick={() => { setCurrentRoute(AppRoute.PRICING); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">SEO pricing packages</button> or read our <button onClick={() => { setCurrentRoute(AppRoute.CASE_STUDIES); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">SEO case studies</button> to see real results. You can also <button onClick={() => { setCurrentRoute(AppRoute.ABOUT); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">learn more about our agency</button> and <button onClick={() => { setCurrentRoute(AppRoute.TEAM); }} className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors">meet our expert team</button> before reaching out.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
          <div className="glass p-6 sm:p-10 rounded-2xl sm:rounded-[3rem] border-purple-500/20 hover-lift">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-black">Send us a message</h2>
            </div>
            <form onSubmit={handleGmailSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Full Name" 
                  required
                  className="bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
                />
                <input 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  type="email"
                  placeholder="Work Email" 
                  required
                  className="bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
                />
              </div>
              <input 
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
                placeholder="Service Interested In (e.g., Technical SEO, Link Building)" 
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 mb-6 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
              />
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell us about your project..." 
                required
                className="w-full h-32 bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 mb-8 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
              />
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-500/40 transition-all hover:scale-[1.02] flex items-center justify-center gap-3 group"
              >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Send via Gmail
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-6">
            <div className="glass p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-purple-500/20 hover-lift group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" role="img" aria-label="Email icon">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Email Us</h3>
              <p className="text-slate-400 mb-4 text-sm">Get a response within 24 hours</p>
              <a href="mailto:tayyab@nextgenseo.pro" className="text-purple-400 font-bold hover:text-purple-300 transition-colors block mb-3 break-all text-sm">tayyab@nextgenseo.pro</a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nextgenseotool@gmail.com&su=SEO Inquiry&body=Hi NextGen SEO Team," 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white transition-colors group/link"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Open in Gmail
                <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="glass p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-amber-500/20 hover-lift group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" role="img" aria-label="Phone icon">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Call / WhatsApp</h3>
              <p className="text-slate-400 mb-4 text-sm">Mon-Fri, 9AM-6PM PKT</p>
              <a href="tel:+923480440402" className="text-amber-400 font-bold hover:text-amber-300 transition-colors flex items-center gap-2 mb-3">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                +92 348 0440402
              </a>
              <a href="https://wa.me/923480440402" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 font-bold hover:bg-green-500/20 hover:border-green-500/50 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                WhatsApp Us
              </a>
            </div>

            <div className="glass p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-violet-500/20 hover-lift group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" role="img" aria-label="Location icon">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Visit Us</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Chak 250 RB, Umeed Pur<br/>Faisalabad, Punjab 38000, Pakistan</p>
            </div>

            <div className="glass p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-pink-500/20 hover-lift">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span className="gradient-text">Follow Us</span>
              </h3>
              <div className="flex gap-4">
                {[{ href: 'https://www.linkedin.com/company/nextgenseo-official/', label: 'LinkedIn', hover: 'bg-blue-600', path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
                  { href: 'https://x.com/next_genseo', label: 'Twitter', hover: 'bg-sky-500', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
                  { href: 'https://www.instagram.com/next.genseo/', label: 'Instagram', hover: 'bg-pink-600', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' }].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={`w-12 h-12 rounded-xl bg-white/5 hover:${social.hover} transition-all flex items-center justify-center`}>
                    <SvgIcon path={social.path} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pathToRoute = (path: string): AppRoute => {
    const cleaned = path.replace(/^\/+|\/+$/g, '') || AppRoute.HOME;
    if (cleaned === AppRoute.HOME) return AppRoute.HOME;
    if (Object.values(AppRoute).includes(cleaned as AppRoute)) return cleaned as AppRoute;
    if (cleaned.startsWith('blog')) return AppRoute.BLOG;
    return AppRoute.HOME;
  };

  const [currentRoute, setCurrentRouteState] = useState<AppRoute>(() => pathToRoute(location.pathname));

  const setCurrentRoute = useCallback((route: AppRoute) => {
    setCurrentRouteState(route);
    navigate(route === AppRoute.HOME ? '/' : `/${route}`);
  }, [navigate]);

  // Initialize sample data on first load
  React.useEffect(() => {
    const initData = () => {
      const existingCases = localStorage.getItem('caseStudies');
      if (!existingCases || JSON.parse(existingCases).length < 6) {
        localStorage.setItem('caseStudies', JSON.stringify(SAMPLE_CASES));
      }
      if (!localStorage.getItem('teamMembers')) {
        localStorage.setItem('teamMembers', JSON.stringify(SAMPLE_TEAM_MEMBERS));
      }
      const existingListings = localStorage.getItem('marketplaceListings');
      if (!existingListings || JSON.parse(existingListings).length === 0) {
        localStorage.setItem('marketplaceListings', JSON.stringify(SAMPLE_MARKETPLACE_LISTINGS));
      }
    };
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(initData);
    } else {
      setTimeout(initData, 200);
    }
  }, []);

  // Handle client-side redirects from admin panel
  React.useEffect(() => {
    try {
      const redirects: {from: string; to: string}[] = JSON.parse(localStorage.getItem('siteRedirects') || '[]');
      const currentPath = location.pathname.replace(/^\//, '');
      const match = redirects.find(r => r.from === currentPath);
      if (match) {
        const dest = match.to.startsWith('/') ? match.to : '/' + match.to;
        navigate(dest, { replace: true });
      }
    } catch {}
  }, [location.pathname]);

  // Sync route when browser back/forward is used
  React.useEffect(() => {
    setCurrentRouteState(pathToRoute(location.pathname));
  }, [location.pathname]);

  // Update page title when route changes
  React.useEffect(() => {
    const routeTitles: Record<string, string> = {
      [AppRoute.HOME]: 'SEO Services | Best SEO Agency & Link Building Services 2026',
      [AppRoute.ABOUT]: 'About Us | NextGen SEO Agency - Tayyab Mehmood',
      [AppRoute.TEAM]: 'Our Team | SEO Experts | NextGen SEO Agency',
      [AppRoute.BLOG]: 'Blog | SEO Insights & Strategies | NextGen SEO',
      [AppRoute.CONTACT]: 'Contact Us | Get Free SEO Audit | NextGen SEO',
      [AppRoute.PRICING]: 'SEO Pricing Packages | Affordable SEO Services 2026 | NextGen SEO',
      [AppRoute.CASE_STUDIES]: 'SEO Case Studies | 300%+ Traffic Growth | NextGen SEO',
      [AppRoute.SERVICE_ONPAGE]: 'On-Page SEO Optimization Services 2026 | NextGen SEO',
      [AppRoute.SERVICE_OFFPAGE]: 'Off-Page SEO & Link Building Services 2026 | NextGen SEO',
      [AppRoute.SERVICE_TECHNICAL]: 'Technical SEO Services | Core Web Vitals | NextGen SEO',
      [AppRoute.SERVICE_AI]: 'AI-Powered SEO Services 2026 | NextGen SEO',
      [AppRoute.ADMIN]: 'Admin Panel | NextGen SEO',
      [AppRoute.MARKETPLACE]: 'Backlink Marketplace | Buy High-DA Backlinks | NextGen SEO',
      [AppRoute.BUY_BACKLINKS]: 'Buy Backlinks | High-Authority Link Building | NextGen SEO',
      [AppRoute.TOOL_AUDIT]: 'Free SEO Audit Tool — Instant Website Health Check | NextGen SEO',
      [AppRoute.TOOL_KEYWORDS]: 'Free Keyword Research Tool — Semantic Keyword Lab | NextGen SEO',
      [AppRoute.TOOL_WRITER]: 'Free AI SEO Content Writer — Generate Optimized Drafts | NextGen SEO',
      [AppRoute.TOOL_COMPETITOR]: 'Free Competitor Analysis Tool — SEO Intel | NextGen SEO',
      [AppRoute.TOOL_ASSISTANT]: 'Free AI SEO Expert Chat — Instant SEO Answers | NextGen SEO',
      [AppRoute.FREE_AUDIT_PAGE]: 'Free Professional SEO Audit — Get Your Growth Plan | NextGen SEO',
      [AppRoute.COMMUNITY]: 'SEO Community — Connect, Share & Grow | NextGen SEO',
    };
    const routeDescriptions: Record<string, string> = {
      [AppRoute.HOME]: 'Grow organic traffic by 300%+ with expert SEO services, link building, and affordable packages from NextGen SEO Agency by Tayyab Mehmood.',
      [AppRoute.ABOUT]: 'Learn about NextGen SEO Agency founded by Tayyab Mehmood. 10+ years of SEO expertise, 200+ happy clients, proven results.',
      [AppRoute.TEAM]: 'Meet the NextGen SEO expert team — link builders, SEO specialists, content strategists, and technical SEO experts.',
      [AppRoute.BLOG]: 'Expert SEO insights, link building strategies, and digital marketing tips from the NextGen SEO team.',
      [AppRoute.CONTACT]: 'Contact NextGen SEO Agency for a free SEO audit. Get expert SEO consultation from Tayyab Mehmood.',
      [AppRoute.PRICING]: 'Affordable SEO packages from $1200/month. Basic, Standard, Premium & Custom plans. Transparent pricing with guaranteed results.',
      [AppRoute.CASE_STUDIES]: 'Real SEO case studies showing 300-890% traffic growth. See how NextGen SEO transforms businesses.',
      [AppRoute.SERVICE_ONPAGE]: 'Professional on-page SEO optimization. Keyword strategy, meta tags, content optimization for Google rankings.',
      [AppRoute.SERVICE_OFFPAGE]: 'Expert link building and off-page SEO. High-authority backlinks, digital PR, and brand mentions.',
      [AppRoute.SERVICE_TECHNICAL]: 'Technical SEO services. Core Web Vitals, schema markup, crawlability, and site speed optimization.',
      [AppRoute.SERVICE_AI]: 'AI-powered SEO strategies. Predictive analytics, semantic mapping, and automated SEO insights.',
      [AppRoute.MARKETPLACE]: 'Browse and buy high-DA backlinks from top authority sites. Transparent pricing, real metrics.',
      [AppRoute.BUY_BACKLINKS]: 'Buy high-authority backlinks for your website. Vetted sites, real traffic, white-hat link building.',
      [AppRoute.TOOL_AUDIT]: 'Free instant SEO audit. Check your website technical health score and get prioritized SEO fixes in seconds.',
      [AppRoute.TOOL_KEYWORDS]: 'Free semantic keyword research tool. Discover keyword clusters, search volume, difficulty, and ranking opportunities.',
      [AppRoute.TOOL_WRITER]: 'Free AI SEO content writer. Generate optimized content drafts with tone control and keyword placement.',
      [AppRoute.TOOL_COMPETITOR]: 'Free competitor analysis tool. Reverse-engineer rival backlink profiles and find content gaps to exploit.',
      [AppRoute.TOOL_ASSISTANT]: 'Free AI SEO expert assistant. Get instant answers on SEO strategy, link building, and technical fixes.',
      [AppRoute.FREE_AUDIT_PAGE]: 'Get a free professional SEO audit of your website. Technical health, keyword gaps, and actionable growth plan.',
      [AppRoute.COMMUNITY]: 'Join the NextGen SEO community. Connect with founders, share strategies, and grow your organic traffic.',
    };
    const routeCanonicals: Record<string, string> = {
      [AppRoute.HOME]: 'https://www.nextgenseo.pro',
      [AppRoute.ABOUT]: 'https://www.nextgenseo.pro/about',
      [AppRoute.TEAM]: 'https://www.nextgenseo.pro/team',
      [AppRoute.BLOG]: 'https://www.nextgenseo.pro/blog',
      [AppRoute.CONTACT]: 'https://www.nextgenseo.pro/contact',
      [AppRoute.PRICING]: 'https://www.nextgenseo.pro/pricing',
      [AppRoute.CASE_STUDIES]: 'https://www.nextgenseo.pro/case_studies',
      [AppRoute.SERVICE_ONPAGE]: 'https://www.nextgenseo.pro/service_onpage',
      [AppRoute.SERVICE_OFFPAGE]: 'https://www.nextgenseo.pro/service_offpage',
      [AppRoute.SERVICE_TECHNICAL]: 'https://www.nextgenseo.pro/service_technical',
      [AppRoute.SERVICE_AI]: 'https://www.nextgenseo.pro/service_ai',
      [AppRoute.MARKETPLACE]: 'https://www.nextgenseo.pro/buy-backlinks',
      [AppRoute.BUY_BACKLINKS]: 'https://www.nextgenseo.pro/buy-backlinks',
      [AppRoute.TOOL_AUDIT]: 'https://www.nextgenseo.pro/tool_audit',
      [AppRoute.TOOL_KEYWORDS]: 'https://www.nextgenseo.pro/tool_keywords',
      [AppRoute.TOOL_WRITER]: 'https://www.nextgenseo.pro/tool_writer',
      [AppRoute.TOOL_COMPETITOR]: 'https://www.nextgenseo.pro/tool_competitor',
      [AppRoute.TOOL_ASSISTANT]: 'https://www.nextgenseo.pro/tool_assistant',
      [AppRoute.FREE_AUDIT_PAGE]: 'https://www.nextgenseo.pro/free_audit_page',
      [AppRoute.COMMUNITY]: 'https://www.nextgenseo.pro/community',
    };
    document.title = routeTitles[currentRoute] || 'NextGen SEO Agency';
    const desc = routeDescriptions[currentRoute];
    if (desc) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', desc);
      // OG tags bhi update karo
      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', desc);
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', routeTitles[currentRoute] || 'NextGen SEO Agency');
      let twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', routeTitles[currentRoute] || 'NextGen SEO Agency');
      let twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', desc);
    }
    // Canonical URL update
    const canonicalUrl = routeCanonicals[currentRoute] || `https://www.nextgenseo.pro/${currentRoute}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [currentRoute]);

  const ToolPage = React.memo(({ title, desc }: { title: string; desc: string }) => (
    <div className="pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 mb-6">
          <span className="text-xs font-black uppercase tracking-widest text-purple-400">Coming Soon</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">{title}</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">{desc}</p>
      </div>
      <div className="glass p-8 rounded-2xl text-center">
        <p className="text-slate-300">This tool is being upgraded. In the meantime, our experts can run it for you manually.</p>
        <button onClick={() => { setCurrentRoute(AppRoute.CONTACT); }} className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-xl font-black text-sm transition-all hover:scale-105">Request This Analysis</button>
      </div>
    </div>
  ));

  const renderContent = useMemo(() => {
    switch (currentRoute) {
      case AppRoute.HOME: return (
        <>
          <Hero onStart={setCurrentRoute} />
          <ClientsCarousel />
          <ScrollReveal>
            <InteractiveServices />
          </ScrollReveal>
          <section className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black mb-4 text-center">
                A Practical <span className="gradient-text">SEO Strategy for SaaS Growth</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                SaaS SEO brings technical health, useful content, and trusted links together. Start by understanding what potential customers search for, then match those questions to clear pages about your product, features, and solutions. Strong keyword research and search intent help each page serve a real need instead of repeating the same phrases.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                A sound plan also checks whether search engines can crawl and index your site, and whether pages work well on mobile. Improve titles, headings, internal links, structured data, and page speed where they help people and search engines. Relevant editorial mentions can then strengthen your site's authority over time.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Measure progress with organic impressions, qualified visits, and conversions, then refine the plan as your product and market change. Explore our <a href="/service_onpage" className="text-purple-300 hover:text-purple-200 underline underline-offset-4">on-page SEO</a>, <a href="/service_technical" className="text-purple-300 hover:text-purple-200 underline underline-offset-4">technical SEO</a>, and <a href="/service_offpage" className="text-purple-300 hover:text-purple-200 underline underline-offset-4">publisher outreach</a> services.
              </p>
            </div>
          </section>
          <ScrollReveal delay={100}>
            <LinkBuildingServices />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <DashboardPreview />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <BeforeAfter />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <Testimonials />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <FAQ />
          </ScrollReveal>
          <Newsletter />
        </>
      );
      // Services
      case AppRoute.SERVICE_ONPAGE: return (
        <ServicePage 
          icon={<PencilIcon className="w-12 h-12 text-white" />}
          title="On-Page SEO Optimization" 
          description="Transform your content into a high-performance ranking machine with our professional semantic optimization frameworks. Advanced keyword placement, meta tag optimization, and content strategy for Google dominance."
          features={SERVICE_ONPAGE_FEATURES}
          benefits="Join hundreds of businesses that saw a 300% increase in organic traffic and Google rankings through on-page SEO mastery."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_OFFPAGE: return (
        <ServicePage 
          icon={<LinkIcon className="w-12 h-12 text-white" />}
          title="Off-Page SEO & Link Building" 
          description="Build high-authority digital ecosystems and professional backlink profiles that establish your brand as a market leader. Expert link building from high-authority sites and digital PR strategies."
          features={SERVICE_OFFPAGE_FEATURES}
          benefits="NextGen SEO's off-page and link building team secures quality backlinks and placements that your competitors cannot reach."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_TECHNICAL: return (
        <ServicePage 
          icon={<CogIcon className="w-12 h-12 text-white" />}
          title="Technical SEO & Site Performance" 
          description="Fix the foundation with our comprehensive technical SEO deep-scans that eliminate barriers between your site and Google's index. Core Web Vitals optimization, schema markup, and crawlability improvements."
          features={SERVICE_TECHNICAL_FEATURES}
          benefits="Technical SEO excellence is the minimum requirement for modern Google rankings. We ensure you never fall behind competitors."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_AI: return (
        <ServicePage 
          icon={<SparklesIcon className="w-12 h-12 text-white" />}
          title="AI-Powered SEO" 
          description="The future is now. We use advanced AI models to predict search trends before they happen."
          features={SERVICE_AI_FEATURES}
          benefits="Leverage the same technology as Silicon Valley giants with NextGen's AI SEO Suite."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );

        // AI Tools — real functional tools
        case AppRoute.TOOL_AUDIT: return <SEOAuditTool setCurrentRoute={setCurrentRoute} />;
        case AppRoute.TOOL_KEYWORDS: return <KeywordLabTool setCurrentRoute={setCurrentRoute} />;
        case AppRoute.TOOL_WRITER: return <ContentWriterTool setCurrentRoute={setCurrentRoute} />;
        case AppRoute.TOOL_COMPETITOR: return <CompetitorIntelTool setCurrentRoute={setCurrentRoute} />;
        case AppRoute.TOOL_ASSISTANT: return <AIExpertChatTool setCurrentRoute={setCurrentRoute} />;
        case AppRoute.FREE_AUDIT_PAGE: return <SEOAuditTool setCurrentRoute={setCurrentRoute} />;

      // Corporate
      case AppRoute.ABOUT: return <AboutPage setCurrentRoute={setCurrentRoute} />;
      case AppRoute.TEAM: return (
        <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400 text-xs font-black uppercase mb-6">Our Team</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6">Meet The <span className="gradient-text">Experts</span></h1>
            <p className="text-sm sm:text-base text-slate-400 max-w-3xl mx-auto leading-relaxed">A diverse team of SEO specialists, content strategists, and technical experts united by one goal: your success.</p>
          </div>
          <Team />
          <div className="mt-20 glass p-12 rounded-[3rem] border-purple-500/20 bg-purple-500/[0.02] text-center">
            <h2 className="text-4xl font-black mb-6">Join Our Growing Team</h2>
            <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg">We're always looking for talented individuals passionate about SEO and digital marketing. If you're driven, creative, and results-oriented, we'd love to hear from you.</p>
            <button onClick={() => { window.location.href = 'mailto:nextgenseotool@gmail.com?subject=Career Opportunity'; }} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-12 py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-500/20 transition-all">View Open Positions</button>
          </div>
        </div>
      );
      case AppRoute.BLOG: return <BlogPageNew />;
      case AppRoute.CONTACT: return <ContactPage setCurrentRoute={setCurrentRoute} />;
      case AppRoute.PRICING: return <Pricing onContact={() => { setCurrentRoute(AppRoute.CONTACT); }} />;
      case AppRoute.CASE_STUDIES: return <CaseStudies />;
      case AppRoute.ADMIN: return <AdminPanel />;
      case AppRoute.MARKETPLACE:
        return <Navigate to="/buy-backlinks" replace />;
      case AppRoute.BUY_BACKLINKS: return (
        <div className="pt-24">
          <Suspense fallback={<PageLoader />}>
            {React.createElement(lazy(() => import('./components/Marketplace')))}
          </Suspense>
        </div>
      );
      case AppRoute.COMMUNITY: return (
        <div className="pt-24">
          <Community />
        </div>
      );

      default: return <Hero onStart={setCurrentRoute} />;
    }
  }, [currentRoute, setCurrentRoute]);

  return (
    <ThemeProvider>
      <div className="min-h-screen selection:bg-purple-500/30 relative">
        <ScrollReset route={currentRoute} />
        <Suspense fallback={null}>
          <ParticleBackground />
          <ScrollProgress />
        </Suspense>
        <Navbar currentRoute={currentRoute} setRoute={setCurrentRoute} />
        <main className="pt-20 sm:pt-24 min-h-screen relative z-10">
          <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={renderContent} />
            {Object.values(AppRoute).filter(r => r !== AppRoute.HOME).map(route => (
              <Route path={`/${route}`} element={renderContent} />
            ))}
            <Route path="/blog/:slug" element={<BlogPostBySlug />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <FloatingActionButton />
        </Suspense>

      <footer className="border-t border-white/5 py-8 px-4 sm:px-6 mt-10 relative overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-pink-500/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] opacity-30" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10">
            {/* Logo & About */}
            <div className="lg:col-span-1">
              <button className="flex items-center gap-3 mb-4 group cursor-pointer" onClick={() => { setCurrentRoute(AppRoute.HOME); }}>
                <img src="/pics/logo .webp" alt="NextGen SEO" className="w-14 h-14 object-contain shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-lg font-black tracking-normal whitespace-nowrap text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">NextGen <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">SEO</span></span>
              </button>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-xs">NextGen SEO helps brands earn relevant guest post placements and white-hat backlinks that strengthen domain authority, improve rankings, and sustain long-term organic growth.</p>
              <div className="flex gap-2">
                {[{ href: 'https://www.linkedin.com/company/nextgenseo-official/', label: 'LinkedIn', hover: 'hover:bg-blue-600' },
                  { href: 'https://x.com/next_genseo', label: 'Twitter', hover: 'hover:bg-sky-500' },
                  { href: 'https://www.instagram.com/next.genseo/', label: 'Instagram', hover: 'hover:bg-pink-600' }].map((social, i) => {
                  const paths = ['M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z', 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z', 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'];
                  return (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={`w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center ${social.hover} transition-all border border-white/10 text-slate-400`}>
                      <SvgIcon path={paths[i]} className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links — 4 cols */}
            <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* Services */}
              <div>
                <h4 className="font-black mb-3 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Services</h4>
                <ul className="space-y-2 text-white text-sm">
                  <li><a href={`#${AppRoute.SERVICE_ONPAGE}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.SERVICE_ONPAGE); }} className="hover:text-purple-400 transition-colors">On-Page SEO</a></li>
                  <li><a href={`#${AppRoute.SERVICE_OFFPAGE}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.SERVICE_OFFPAGE); }} className="hover:text-purple-400 transition-colors">Off-Page &amp; PR</a></li>
                  <li><a href={`#${AppRoute.SERVICE_TECHNICAL}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.SERVICE_TECHNICAL); }} className="hover:text-purple-400 transition-colors">Technical SEO</a></li>
                  <li><a href={`#${AppRoute.SERVICE_AI}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.SERVICE_AI); }} className="hover:text-purple-400 transition-colors">AI Solutions</a></li>
                  <li><a href={`/${AppRoute.BUY_BACKLINKS}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.BUY_BACKLINKS); }} className="hover:text-purple-400 transition-colors">Marketplace</a></li>
                  <li><a href={`/${AppRoute.BUY_BACKLINKS}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.BUY_BACKLINKS); }} className="hover:text-purple-400 transition-colors">Buy Backlinks</a></li>
                </ul>
              </div>
              {/* Company */}
              <div>
                <h4 className="font-black mb-3 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Company</h4>
                <ul className="space-y-2 text-white text-sm">
                  <li><a href="/" onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.HOME); }} className="hover:text-amber-400 transition-colors">Home</a></li>
                  <li><a href={`/${AppRoute.ABOUT}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.ABOUT); }} className="hover:text-amber-400 transition-colors">About Us</a></li>
                  <li><a href={`/${AppRoute.TEAM}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TEAM); }} className="hover:text-amber-400 transition-colors">Our Team</a></li>
                  <li><a href={`/${AppRoute.BLOG}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.BLOG); }} className="hover:text-amber-400 transition-colors">Blog</a></li>
                  <li><a href={`/${AppRoute.CONTACT}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.CONTACT); }} className="hover:text-amber-400 transition-colors">Contact</a></li>
                  <li><a href={`/${AppRoute.PRICING}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.PRICING); }} className="hover:text-amber-400 transition-colors">Pricing</a></li>
                  <li><a href={`/${AppRoute.CASE_STUDIES}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.CASE_STUDIES); }} className="hover:text-amber-400 transition-colors">Case Studies</a></li>
                </ul>
              </div>
              {/* Contact */}
              <div>
                <h4 className="font-black mb-3 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Contact</h4>
                <ul className="space-y-2 text-white text-sm">
                  <li><a href="https://wa.me/923480440402" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">WhatsApp</a></li>
                  <li><a href="mailto:tayyab@nextgenseo.pro" className="hover:text-blue-400 transition-colors">Email</a></li>
                  <li><a href="tel:+923480440402" className="hover:text-purple-400 transition-colors">Call Us</a></li>
                  <li><a href="mailto:nextgenseotool@gmail.com" className="hover:text-blue-400 transition-colors">Support Email</a></li>
                </ul>
              </div>
              {/* Social & Reviews */}
              <div>
                <h4 className="font-black mb-3 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Connect</h4>
                <ul className="space-y-2 text-white text-sm">
                  <li><a href="https://www.linkedin.com/company/nextgenseo-official/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn (Company)</a></li>
                  <li><a href="https://www.linkedin.com/in/tayyab-mehmood-seo/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn (Tayyab)</a></li>
                  <li><a href="https://x.com/next_genseo" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">Twitter / X</a></li>
                  <li><a href="https://www.instagram.com/next.genseo/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">Instagram (Company)</a></li>
                  <li><a href="https://www.instagram.com/tayyab_backlinks" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">Instagram (Tayyab)</a></li>
                  <li><a href="https://clutch.co/profile/nextgen-seo-0" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Clutch Reviews</a></li>
                  <li><a href="https://www.designrush.com/agency/profile/next-gen-seo#reviews" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">DesignRush</a></li>
                </ul>
              </div>
              {/* Free Tools */}
              <div>
                <h4 className="font-black mb-3 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Free Tools</h4>
                <ul className="space-y-2 text-white text-sm">
                  <li><a href={`/${AppRoute.TOOL_AUDIT}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TOOL_AUDIT); }} className="hover:text-purple-400 transition-colors">SEO Audit</a></li>
                  <li><a href={`/${AppRoute.TOOL_KEYWORDS}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TOOL_KEYWORDS); }} className="hover:text-purple-400 transition-colors">Keyword Lab</a></li>
                  <li><a href={`/${AppRoute.TOOL_WRITER}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TOOL_WRITER); }} className="hover:text-purple-400 transition-colors">AI Content Writer</a></li>
                  <li><a href={`/${AppRoute.TOOL_COMPETITOR}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TOOL_COMPETITOR); }} className="hover:text-purple-400 transition-colors">Competitor Intel</a></li>
                  <li><a href={`/${AppRoute.TOOL_ASSISTANT}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.TOOL_ASSISTANT); }} className="hover:text-purple-400 transition-colors">AI Expert Chat</a></li>
                  <li><a href={`/${AppRoute.COMMUNITY}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.COMMUNITY); }} className="hover:text-purple-400 transition-colors">Community</a></li>
                  <li><a href={`/${AppRoute.FREE_AUDIT_PAGE}`} onClick={(e) => { e.preventDefault(); setCurrentRoute(AppRoute.FREE_AUDIT_PAGE); }} className="hover:text-purple-400 transition-colors">Free SEO Audit</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-6 border-t border-white/5">
            <div className="flex flex-col items-center gap-3 mb-4">
              <p className="text-xs font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Our Reviews</p>
              <div className="flex items-center gap-6">
                <a href="https://clutch.co/profile/nextgen-seo-0" target="_blank" rel="noopener noreferrer">
                  <img src="/pics/clutch-review.png" alt="Clutch Review" className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity" />
                </a>
                <a href="https://www.designrush.com/agency/profile/next-gen-seo#reviews" target="_blank" rel="noopener noreferrer">
                  <img src="/pics/Design Rush.png" alt="DesignRush" className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-white text-xs font-semibold">
              <p>© 2026 NextGen SEO. Masterminded by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Tayyab Mehmood</span></p>
              <div className="flex items-center gap-4">
                <a href="/privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all">Privacy Policy</a>
                <a href="/terms.html" target="_blank" rel="noopener noreferrer" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all">Terms of Service</a>
                <a href="/refund.html" target="_blank" rel="noopener noreferrer" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all">Refund Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;
