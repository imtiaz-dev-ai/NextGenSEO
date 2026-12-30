import React, { useState, useEffect } from 'react';
import { saveBlogToSupabase, getBlogsWithLegacyFallback, updateBlogInSupabase, deleteBlogFromSupabase, saveCaseToSupabase, getCasesFromSupabase, updateCaseInSupabase, deleteCaseFromSupabase, saveTeamToSupabase, getTeamFromSupabase, updateTeamInSupabase, deleteTeamFromSupabase, getChatMessagesFromSupabase, deleteChatMessageFromSupabase, saveMarketplaceListingToSupabase, getMarketplaceListingsFromSupabase, updateMarketplaceListingInSupabase, deleteMarketplaceListingFromSupabase, uploadFileToStorage, hasAdminSession, signInAdmin, signOutAdmin } from '../utils/data';

interface ChatMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
}

interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  challenge: string;
  trafficGrowth: string;
  keywordsRanked: string;
  revenueIncrease: string;
  duration: string;
  image: string;
  color: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  twitter?: string;
}


const ImageUploadField = ({ image, onImageChange, onImageRemove, label, folder = 'blogs', aspect = 'landscape', onUploadStateChange }: { image: string; onImageChange: (img: string) => void; onImageRemove: () => void; label: string; folder?: string; aspect?: string; onUploadStateChange?: (uploading: boolean) => void }) => {
  const [urlInput, setUrlInput] = React.useState('');
  const [mode, setMode] = React.useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    onUploadStateChange?.(uploading);
  }, [uploading, onUploadStateChange]);

  const handleUrl = () => {
    if (urlInput.trim()) { onImageChange(urlInput.trim()); setUrlInput(''); }
  };

  const handleFile = async (file: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { setError('File too large (max 10MB)'); return; }
    setError('');
    setUploading(true);
    setProgress(0);
    try {
      const url = await uploadFileToStorage(file, folder, setProgress);
      onImageChange(url);
    } catch (e: any) {
      setError('Upload failed: ' + (e?.message || 'Check Supabase Storage configuration'));
    }
    setUploading(false);
  };

  return (
    <div>
      <label className="block text-sm font-bold text-slate-300 mb-2">{label}</label>
      <div className="flex gap-2 mb-3">
        <button type="button" onClick={() => setMode('upload')} className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${mode === 'upload' ? 'bg-purple-500 text-white' : 'glass text-slate-400'}`}>Upload File</button>
        <button type="button" onClick={() => setMode('url')} className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${mode === 'url' ? 'bg-purple-500 text-white' : 'glass text-slate-400'}`}>Image URL</button>
      </div>
      {error && <p className="text-red-400 text-xs mb-2 font-bold">{error}</p>}
      {image ? (
        <div className="relative">
          <img src={image} alt="preview" className={`w-full ${aspect === 'square' ? 'h-48' : 'h-40'} object-contain bg-slate-900 rounded-lg`} />
          <button type="button" onClick={onImageRemove} className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 px-3 py-1 rounded-lg text-xs font-bold text-white transition-all">Remove</button>
        </div>
      ) : mode === 'url' ? (
        <div className="flex gap-2">
          <input type="text" placeholder="https://images.unsplash.com/..." value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUrl()}
            className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none text-sm" />
          <button type="button" onClick={handleUrl} className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg font-bold text-sm transition-all">Add</button>
        </div>
      ) : (
        <label className={`flex flex-col items-center justify-center w-full h-36 border-2 border-dashed rounded-lg transition-all ${uploading ? 'border-purple-500 bg-purple-500/5 cursor-wait' : 'border-purple-500/50 cursor-pointer hover:border-purple-500 hover:bg-purple-500/5'} group`}>
          {uploading ? (
            <div className="flex flex-col items-center gap-2 w-full px-8">
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-purple-400 text-sm font-bold">Uploading... {progress}%</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <svg className="w-10 h-10 text-purple-400/60 group-hover:text-purple-400 mb-2 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-slate-300 font-bold">Click to upload image</p>
              <p className="text-xs text-slate-500 mt-1">PNG, JPG, WebP (max 10MB)</p>
            </div>
          )}
          <input type="file" accept="image/*" disabled={uploading} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ''; }} className="hidden" />
        </label>
      )}
    </div>
  );
};

const DashboardIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const MessageIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const BlogIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const CaseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TeamIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM15 20h.01" />
  </svg>
);

const MarketIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

const RedirectIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
);

// ─── Universal Slug Utilities ───────────────────────────────────────────────
const toSlug = (str: string) =>
  str.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const SlugField = ({
  slug, onChange, prefix, existingSlugs, currentId
}: {
  slug: string;
  onChange: (s: string) => void;
  prefix: string;
  existingSlugs: string[];
  currentId?: string;
}) => {
  const isDuplicate = slug && existingSlugs.includes(slug);
  return (
    <div>
      <label className="block text-sm font-bold text-slate-300 mb-2">
        URL Slug <span className="text-slate-500 font-normal">(auto-generated if blank)</span>
      </label>
      <div className={`flex items-center gap-2 bg-slate-900/50 border rounded-lg px-4 py-3 transition-all ${
        isDuplicate ? 'border-red-500' : 'border-white/10 focus-within:border-purple-500'
      }`}>
        <span className="text-slate-500 text-sm whitespace-nowrap">{prefix}/</span>
        <input
          type="text"
          placeholder="my-custom-slug"
          value={slug}
          onChange={e => onChange(toSlug(e.target.value))}
          className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-sm"
        />
      </div>
      {isDuplicate && <p className="text-red-400 text-xs mt-1 font-bold">⚠ This slug is already in use. Please choose another.</p>}
      {slug && !isDuplicate && <p className="text-emerald-400 text-xs mt-1 font-mono">✓ {prefix}/{slug}</p>}
    </div>
  );
};

interface MarketplaceListing {
  id: string;
  domain: string;
  dr: number;
  traffic: string;
  niche: string;
  price: number;
  turnaround?: string;
  guestPost?: boolean;
  linkInsertion?: boolean;
}

const AdminPanel: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'messages' | 'blogs' | 'cases' | 'team' | 'marketplace' | 'redirects'>('dashboard');
  const [redirects, setRedirects] = useState<{id: string; from: string; to: string}[]>(() => {
    try { return JSON.parse(localStorage.getItem('siteRedirects') || '[]'); } catch { return []; }
  });
  const [redirectFrom, setRedirectFrom] = useState('');
  const [redirectTo, setRedirectTo] = useState('');
  const [redirectError, setRedirectError] = useState('');
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [showListingForm, setShowListingForm] = useState(false);
  const [editingListing, setEditingListing] = useState<MarketplaceListing | null>(null);
  const [listingForm, setListingForm] = useState({ domain: '', dr: '', traffic: '', niche: '', price: '', turnaround: '', guestPost: true, linkInsertion: true });
  const [bulkImportText, setBulkImportText] = useState('');
  const [bulkImportStatus, setBulkImportStatus] = useState('');
  const [bulkImporting, setBulkImporting] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const inactivityTimeout = 5 * 60 * 1000;
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogImage, setBlogImage] = useState<string>('');
  const [blogImageUploading, setBlogImageUploading] = useState(false);
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    author: '',
    readTime: '5 min',
    slug: '',
    image: ''
  });
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [showCaseForm, setShowCaseForm] = useState(false);
  const [editingCase, setEditingCase] = useState<CaseStudy | null>(null);
  const [caseImage, setCaseImage] = useState<string>('');
  const [caseForm, setCaseForm] = useState({
    client: '',
    industry: '',
    challenge: '',
    trafficGrowth: '',
    keywordsRanked: '',
    revenueIncrease: '',
    duration: '',
    slug: '',
    image: '',
    color: 'purple'
  });
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState<TeamMember | null>(null);
  const [teamImage, setTeamImage] = useState<string>('');
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    slug: '',
    bio: '',
    image: '',
    linkedin: '',
    twitter: ''
  });

  useEffect(() => {
    let mounted = true;
    hasAdminSession()
      .then(loggedIn => {
        if (!mounted || !loggedIn) return;
        setIsLoggedIn(true);
        loadChatMessages();
        loadBlogs();
        loadCases();
        loadTeam();
        loadListings();
      })
      .catch(error => {
        console.error('Could not restore admin session:', error);
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    const checkInactivity = setInterval(() => {
      const now = Date.now();
      if (now - lastActivity > inactivityTimeout) {
        handleLogout();
        alert('Session expired due to inactivity. Please login again.');
      }
    }, 30000);
    return () => clearInterval(checkInactivity);
  }, [isLoggedIn, lastActivity]);

  useEffect(() => {
    if (!isLoggedIn) return;
    const updateActivity = () => setLastActivity(Date.now());
    window.addEventListener('mousedown', updateActivity);
    window.addEventListener('keydown', updateActivity);
    return () => {
      window.removeEventListener('mousedown', updateActivity);
      window.removeEventListener('keydown', updateActivity);
    };
  }, [isLoggedIn]);

  const loadChatMessages = async () => {
    try {
      const messages = await getChatMessagesFromSupabase();
      setChatMessages(messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const loadBlogs = async () => {
    try {
      const savedBlogs = await getBlogsWithLegacyFallback();
      setBlogs(savedBlogs);
    } catch (error) {
      console.error('Error loading blogs:', error);
    }
  };

  const loadCases = async () => {
    try {
      const savedCases = await getCasesFromSupabase();
      setCases(savedCases);
    } catch (error) {
      console.error('Error loading cases:', error);
    }
  };

  const loadListings = async () => {
    try {
      let data = await getMarketplaceListingsFromSupabase();
      if (!data || data.length === 0) {
        await new Promise(r => setTimeout(r, 1500));
        data = await getMarketplaceListingsFromSupabase();
      }
      setListings(data as MarketplaceListing[]);
    } catch (error) {
      console.error('Error loading listings:', error);
    }
  };

  const parseBulkListings = (text: string): MarketplaceListing[] => {
    const domainPattern = /(?:https?:\/\/)?(?:www\.)?([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.[a-z]{2,}(?:\.[a-z]{2,})?)/gi;
    const parsed: MarketplaceListing[] = [];
    const seen = new Set<string>();

    for (const chunk of text.replace(/\r/g, '').split('$')) {
      const normalizedChunk = chunk.replace(/^\s*url\s*dr\s*price\s*/i, '');
      domainPattern.lastIndex = 0;
      const match = domainPattern.exec(normalizedChunk);
      if (!match) continue;

      const remainder = normalizedChunk.slice(match.index + match[0].length);
      const metrics = remainder.match(/(\d{2})(\d{2,3})\s*$/);
      if (!metrics) continue;

      const domain = match[1].trim().toLowerCase();
      if (!domain || seen.has(domain)) continue;
      seen.add(domain);

      parsed.push({
        id: '',
        domain,
        dr: Number(metrics[1]),
        traffic: '',
        niche: 'General',
        price: Number(metrics[2]),
        turnaround: '3-5 days',
        guestPost: true,
        linkInsertion: true,
      });
    }

    return parsed;
  };

  const handleBulkImport = async () => {
    const parsed = parseBulkListings(bulkImportText);
    if (parsed.length === 0) {
      setBulkImportStatus('No valid listings found. Use URL, DR and price format, separated by $.');
      return;
    }

    setBulkImporting(true);
    setBulkImportStatus(`Importing ${parsed.length} listings...`);
    let imported = 0;
    let failed = 0;
    const existingDomains = new Set(listings.map(item => item.domain.toLowerCase()));

    for (const listing of parsed) {
      if (existingDomains.has(listing.domain)) {
        continue;
      }
      try {
        const data = {
          domain: listing.domain,
          dr: listing.dr,
          traffic: listing.traffic,
          niche: listing.niche,
          price: listing.price,
          turnaround: listing.turnaround,
          guestPost: listing.guestPost,
          linkInsertion: listing.linkInsertion,
        };
        const id = await saveMarketplaceListingToSupabase(data);
        existingDomains.add(listing.domain);
        setListings(previous => [...previous, { ...data, id }]);
        imported += 1;
      } catch {
        failed += 1;
      }
    }

    setBulkImportStatus(`Imported ${imported} listings.${failed ? ` ${failed} failed.` : ''} Duplicate domains were skipped.`);
    setBulkImportText('');
    setBulkImporting(false);
  };

  const loadTeam = async () => {
    try {
      const savedTeam = await getTeamFromSupabase();
      setTeamMembers(savedTeam);
    } catch (error) {
      console.error('Error loading team:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await signInAdmin(username, password);
      setIsLoggedIn(true);
      loadChatMessages();
      loadBlogs();
      loadCases();
      loadTeam();
      loadListings();
    } catch (error: any) {
      setLoginError(error.message || 'Login failed.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOutAdmin();
    } catch (error: any) {
      console.error('Could not sign out from Supabase:', error);
    }
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteChatMessageFromSupabase(id);
      setChatMessages(chatMessages.filter(m => m.id !== id));
    } catch (error: any) {
      alert('Error deleting message: ' + error.message);
    }
  };

  const saveBlog = async () => {
    if (!blogForm.title || !blogForm.content) { alert('Title and content required!'); return; }
    if (blogImageUploading) { alert('Please wait for the blog image upload to finish.'); return; }
    const finalSlug = (blogForm as any).slug?.trim() || toSlug(blogForm.title);
    const otherSlugs = blogs.filter(b => b.id !== editingBlog?.id).map((b: any) => b.slug || toSlug(b.title));
    if (otherSlugs.includes(finalSlug)) { alert(`Slug "${finalSlug}" is already in use. Please choose another.`); return; }
    try {
      const blogData = { ...blogForm, slug: finalSlug, readTime: (blogForm as any).readTime || '5 min', date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) };
      let deploymentStatus: { deploymentTriggered?: boolean; deploymentError?: string } | undefined;
      if (editingBlog) {
        deploymentStatus = await updateBlogInSupabase(editingBlog.id, blogData);
        setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...blogData, id: editingBlog.id } : b));
      } else {
        const result = await saveBlogToSupabase(blogData);
        deploymentStatus = result;
        const docId = result.id;
        setBlogs([...blogs, { ...blogData, id: docId }]);
      }
      setBlogForm({ title: '', excerpt: '', content: '', category: '', author: '', readTime: '5 min', slug: '', image: '' });
      setBlogImage('');
      setBlogImageUploading(false);
      setShowBlogForm(false);
      setEditingBlog(null);
      alert(deploymentStatus?.deploymentTriggered
        ? 'Blog saved! Vercel deployment has started and will update the blog page and sitemap.'
        : `Blog saved! ${deploymentStatus?.deploymentError || 'Automatic deployment status was not returned.'}`);
    } catch (error: any) { alert('Error: ' + error.message); }
  };

  const editBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm(blog);
    setBlogImage(blog.image);
    setShowBlogForm(true);
  };

  const deleteBlog = async (id: string) => {
    if (confirm('Delete this blog?')) {
      try {
        const deploymentStatus = await deleteBlogFromSupabase(id);
        setBlogs(blogs.filter(b => b.id !== id));
        alert(deploymentStatus?.deploymentTriggered
          ? 'Blog deleted! Vercel deployment has started and will update the sitemap.'
          : `Blog deleted! ${deploymentStatus?.deploymentError || 'Automatic deployment status was not returned.'}`);
      } catch (error: any) {
        alert('Error deleting blog: ' + error.message);
      }
    }
  };

  const saveCase = async () => {
    if (!caseForm.client || !caseForm.industry) { alert('Client and industry required!'); return; }
    const finalSlug = (caseForm as any).slug?.trim() || toSlug(caseForm.client + '-' + caseForm.industry);
    const otherSlugs = cases.filter(c => c.id !== editingCase?.id).map((c: any) => c.slug || toSlug(c.client + '-' + c.industry));
    if (otherSlugs.includes(finalSlug)) { alert(`Slug "${finalSlug}" is already in use.`); return; }
    try {
      const caseData = { ...caseForm, slug: finalSlug };
      if (editingCase) {
        await updateCaseInSupabase(editingCase.id, caseData);
        setCases(cases.map(c => c.id === editingCase.id ? { ...caseData, id: editingCase.id } : c));
      } else {
        const docId = await saveCaseToSupabase(caseData);
        setCases([...cases, { ...caseData, id: docId }]);
      }
      setCaseForm({ client: '', industry: '', challenge: '', trafficGrowth: '', keywordsRanked: '', revenueIncrease: '', duration: '', slug: '', image: '', color: 'purple' });
      setCaseImage(''); setShowCaseForm(false); setEditingCase(null);
      alert('Case saved!');
    } catch (error: any) { alert('Error: ' + error.message); }
  };

  const editCase = (caseStudy: CaseStudy) => {
    setEditingCase(caseStudy);
    setCaseForm({ ...caseStudy, slug: (caseStudy as any).slug || '' } as any);
    setCaseImage(caseStudy.image);
    setShowCaseForm(true);
  };

  const deleteCase = async (id: string) => {
    if (confirm('Delete this case?')) {
      try {
        await deleteCaseFromSupabase(id);
        setCases(cases.filter(c => c.id !== id));
      } catch (error: any) {
        alert('Error deleting case study: ' + error.message);
      }
    }
  };

  const saveTeam = async () => {
    if (!teamForm.name || !teamForm.role) { alert('Name and role required!'); return; }
    const finalSlug = (teamForm as any).slug?.trim() || toSlug(teamForm.name);
    const otherSlugs = teamMembers.filter(t => t.id !== editingTeam?.id).map((t: any) => t.slug || toSlug(t.name));
    if (otherSlugs.includes(finalSlug)) { alert(`Slug "${finalSlug}" is already in use.`); return; }
    try {
      const teamData = { ...teamForm, slug: finalSlug };
      if (editingTeam) {
        await updateTeamInSupabase(editingTeam.id, teamData);
        setTeamMembers(teamMembers.map(t => t.id === editingTeam.id ? { ...teamData, id: editingTeam.id } : t));
      } else {
        const docId = await saveTeamToSupabase(teamData);
        setTeamMembers([...teamMembers, { ...teamData, id: docId }]);
      }
      setTeamForm({ name: '', role: '', slug: '', bio: '', image: '', linkedin: '', twitter: '' });
      setTeamImage(''); setShowTeamForm(false); setEditingTeam(null);
      alert('Member saved!');
    } catch (error: any) { alert('Error: ' + error.message); }
  };

  const editTeam = (member: TeamMember) => {
    setEditingTeam(member);
    setTeamForm({ ...member, slug: (member as any).slug || '' } as any);
    setTeamImage(member.image);
    setShowTeamForm(true);
  };

  const deleteTeam = async (id: string) => {
    if (confirm('Delete this member?')) {
      try {
        await deleteTeamFromSupabase(id);
        setTeamMembers(teamMembers.filter(t => t.id !== id));
      } catch (error: any) {
        alert('Error deleting team member: ' + error.message);
      }
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <div className="glass p-10 rounded-3xl max-w-md w-full border border-purple-500/20">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black mb-2">Admin <span className="gradient-text">Panel</span></h1>
            <p className="text-slate-400">Secure Access</p>
          </div>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-6 py-3 mb-4 focus:ring-2 focus:ring-purple-500/50 focus:outline-none text-white placeholder-slate-500"
              required
            />
            {loginError && <p role="alert" className="text-red-400 text-sm mb-4">{loginError}</p>}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-6 py-3 mb-6 focus:ring-2 focus:ring-purple-500/50 focus:outline-none text-white placeholder-slate-500"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-3 rounded-xl font-black text-lg shadow-lg shadow-purple-500/40 transition-all hover:scale-105"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 pt-6 pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl sm:text-5xl font-black">Admin <span className="gradient-text">Dashboard</span></h1>
            <p className="text-slate-400 text-sm mt-1">Manage your SEO business</p>
          </div>
          <button
            onClick={handleLogout}
            className="glass px-6 py-3 rounded-xl font-bold hover:bg-red-500/10 transition-all border border-red-500/30 text-red-400 hover:text-red-300"
          >
            Logout
          </button>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 flex-wrap">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
            { id: 'messages', label: 'Messages', icon: MessageIcon },
            { id: 'blogs', label: 'Blogs', icon: BlogIcon },
            { id: 'cases', label: 'Cases', icon: CaseIcon },
            { id: 'team', label: 'Team', icon: TeamIcon },
            { id: 'marketplace', label: 'Marketplace', icon: MarketIcon },
            { id: 'redirects', label: 'Redirects', icon: RedirectIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap border ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg border-transparent'
                    : 'glass text-slate-400 hover:text-white border-purple-500/20 hover:border-purple-500/40'
                }`}
              >
                <Icon />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <MessageIcon />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold">Messages</p>
                  <p className="text-3xl font-black text-purple-400">{chatMessages.length}</p>
                </div>
              </div>
            </div>
            <div className="glass p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <BlogIcon />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold">Blogs</p>
                  <p className="text-3xl font-black text-blue-400">{blogs.length}</p>
                </div>
              </div>
            </div>
            <div className="glass p-8 rounded-2xl border border-emerald-500/30 hover:border-emerald-500/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <CaseIcon />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold">Cases</p>
                  <p className="text-3xl font-black text-emerald-400">{cases.length}</p>
                </div>
              </div>
            </div>
            <div className="glass p-8 rounded-2xl border border-pink-500/30 hover:border-pink-500/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                  <TeamIcon />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold">Team</p>
                  <p className="text-3xl font-black text-pink-400">{teamMembers.length}</p>
                </div>
              </div>
            </div>
            <div className="glass p-8 rounded-2xl border border-teal-500/30 hover:border-teal-500/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
                  <MarketIcon />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold">Listings</p>
                  <p className="text-3xl font-black text-teal-400">{listings.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <h2 className="text-3xl font-black mb-6">Messages</h2>
            {chatMessages.length === 0 ? (
              <p className="text-slate-400 text-center py-12">No messages yet</p>
            ) : (
              <div className="space-y-4">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className="p-6 bg-slate-900/30 rounded-xl border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{msg.name}</p>
                        <p className="text-sm text-slate-400">{msg.email}</p>
                      </div>
                      <button onClick={() => deleteMessage(msg.id)} className="text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-1 rounded-lg text-sm font-bold transition-all">Delete</button>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'blogs' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <h2 className="text-3xl font-black">Blogs</h2>
              <button
                onClick={() => {
                  setShowBlogForm(true);
                  setEditingBlog(null);
                  setBlogForm({ title: '', excerpt: '', content: '', category: '', author: '', readTime: '5 min', slug: '', image: '' });
                  setBlogImage('');
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Blog
              </button>
            </div>

            {showBlogForm && (
              <div className="bg-slate-900/50 p-8 rounded-xl mb-8 border border-purple-500/30">
                <h3 className="text-xl font-bold mb-6">{editingBlog ? 'Edit Blog' : 'Create New Blog'}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">Title</label>
                    <input type="text" placeholder="Blog title" value={blogForm.title} onChange={(e) => setBlogForm({...blogForm, title: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">Excerpt</label>
                    <textarea placeholder="Short description" value={blogForm.excerpt} onChange={(e) => setBlogForm({...blogForm, excerpt: e.target.value})} rows={2} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">Content (HTML)</label>
                    <textarea placeholder="Detailed content" value={blogForm.content} onChange={(e) => setBlogForm({...blogForm, content: e.target.value})} rows={5} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Category</label>
                      <input type="text" placeholder="e.g., AI & Trends" value={blogForm.category} onChange={(e) => setBlogForm({...blogForm, category: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Author</label>
                      <input type="text" placeholder="Author name" value={blogForm.author} onChange={(e) => setBlogForm({...blogForm, author: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Read Time</label>
                      <input type="text" placeholder="5 min" value={(blogForm as any).readTime} onChange={(e) => setBlogForm({...blogForm, readTime: e.target.value} as any)} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <SlugField
                    slug={(blogForm as any).slug || ''}
                    onChange={s => setBlogForm({...blogForm, slug: s} as any)}
                    prefix="/blog"
                    existingSlugs={blogs.filter(b => b.id !== editingBlog?.id).map((b: any) => b.slug || toSlug(b.title))}
                  />
                  <ImageUploadField 
                    image={blogImage}
                    onImageChange={(img) => {setBlogImage(img); setBlogForm({...blogForm, image: img});}}
                    onImageRemove={() => {setBlogImage(''); setBlogForm({...blogForm, image: ''});}}
                    label="Featured Image"
                    folder="blogs"
                    onUploadStateChange={setBlogImageUploading}
                  />
                  <div className="flex gap-3 pt-4">
                    <button onClick={saveBlog} className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-bold transition-all">Save Blog</button>
                    <button onClick={() => {setShowBlogForm(false); setBlogImage('');}} className="glass px-8 py-3 rounded-lg font-bold">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {blogs.map((blog) => (
                <div key={blog.id} className="p-6 bg-slate-900/30 rounded-lg border border-white/5 hover:border-white/10 transition-all flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{blog.title}</h3>
                    <p className="text-sm text-purple-400 mt-1">{blog.category}</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">/blog/{(blog as any).slug || toSlug(blog.title)}</p>
                    <p className="text-sm text-slate-400 mt-1">{blog.author}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => editBlog(blog)} className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">Edit</button>
                    <button onClick={() => deleteBlog(blog.id)} className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <h2 className="text-3xl font-black">Case Studies</h2>
              <button
                onClick={() => {
                  setShowCaseForm(true);
                  setEditingCase(null);
                  setCaseForm({ client: '', industry: '', challenge: '', trafficGrowth: '', keywordsRanked: '', revenueIncrease: '', duration: '', slug: '', image: '', color: 'purple' });
                  setCaseImage('');
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Case
              </button>
            </div>

            {showCaseForm && (
              <div className="bg-slate-900/50 p-8 rounded-xl mb-8 border border-purple-500/30">
                <h3 className="text-xl font-bold mb-6">{editingCase ? 'Edit Case' : 'Create New Case'}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Client</label>
                      <input type="text" placeholder="Client name" value={caseForm.client} onChange={(e) => setCaseForm({...caseForm, client: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Industry</label>
                      <input type="text" placeholder="Industry" value={caseForm.industry} onChange={(e) => setCaseForm({...caseForm, industry: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">Challenge</label>
                    <textarea placeholder="Describe the challenge" value={caseForm.challenge} onChange={(e) => setCaseForm({...caseForm, challenge: e.target.value})} rows={2} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Traffic Growth</label>
                      <input type="text" placeholder="+300%" value={caseForm.trafficGrowth} onChange={(e) => setCaseForm({...caseForm, trafficGrowth: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Keywords Ranked</label>
                      <input type="text" placeholder="+150" value={caseForm.keywordsRanked} onChange={(e) => setCaseForm({...caseForm, keywordsRanked: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Revenue Increase</label>
                      <input type="text" placeholder="+250%" value={caseForm.revenueIncrease} onChange={(e) => setCaseForm({...caseForm, revenueIncrease: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Duration</label>
                      <input type="text" placeholder="6 months" value={caseForm.duration} onChange={(e) => setCaseForm({...caseForm, duration: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <SlugField
                    slug={(caseForm as any).slug || ''}
                    onChange={s => setCaseForm({...caseForm, slug: s} as any)}
                    prefix="/cases"
                    existingSlugs={cases.filter(c => c.id !== editingCase?.id).map((c: any) => c.slug || toSlug(c.client + '-' + c.industry))}
                  />
                  <ImageUploadField 
                    image={caseImage}
                    onImageChange={(img) => {setCaseImage(img); setCaseForm({...caseForm, image: img});}}
                    onImageRemove={() => {setCaseImage(''); setCaseForm({...caseForm, image: ''});}}
                    label="Case Image"
                    folder="cases"
                  />
                  <div className="flex gap-3 pt-4">
                    <button onClick={saveCase} className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-bold transition-all">Save Case</button>
                    <button onClick={() => {setShowCaseForm(false); setCaseImage('');}} className="glass px-8 py-3 rounded-lg font-bold">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {cases.map((c) => (
                <div key={c.id} className="p-6 bg-slate-900/30 rounded-lg border border-white/5 hover:border-white/10 transition-all flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{c.client} - {c.industry}</h3>
                    <p className="text-sm text-slate-400 mt-2">{c.challenge}</p>
                    <div className="flex gap-4 mt-3 text-sm">
                      <span className="text-emerald-400 font-bold">{c.trafficGrowth} traffic</span>
                      <span className="text-blue-400 font-bold">{c.keywordsRanked} keywords</span>
                      <span className="text-pink-400 font-bold">{c.duration}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => editCase(c)} className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">Edit</button>
                    <button onClick={() => deleteCase(c.id)} className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <h2 className="text-3xl font-black">Marketplace Listings</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => { setShowListingForm(true); setEditingListing(null); setListingForm({ domain: '', dr: '', traffic: '', niche: '', price: '', turnaround: '', guestPost: true, linkInsertion: true }); }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Add Site
                </button>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-xl mb-8 border border-white/10">
              <div className="flex items-center justify-between mb-3 gap-4">
                <div>
                  <h3 className="text-lg font-black">Bulk Import Websites</h3>
                  <p className="text-xs text-slate-400 mt-1">Paste the copied URL + DR + price list. Records should be separated by $.</p>
                </div>
                <button
                  onClick={handleBulkImport}
                  disabled={bulkImporting || !bulkImportText.trim()}
                  className="shrink-0 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 px-5 py-2.5 rounded-lg font-bold text-sm transition-all"
                >
                  {bulkImporting ? 'Importing...' : 'Import All'}
                </button>
              </div>
              <textarea
                value={bulkImportText}
                onChange={e => setBulkImportText(e.target.value)}
                placeholder="instawp.com79300$appypie.com80350$..."
                className="w-full min-h-32 bg-slate-950/70 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none font-mono text-xs"
              />
              {bulkImportStatus && <p className="text-sm text-emerald-400 mt-3 font-bold">{bulkImportStatus}</p>}
            </div>

            {showListingForm && (
              <div className="bg-slate-900/50 p-8 rounded-xl mb-8 border border-purple-500/30">
                <h3 className="text-xl font-bold mb-6">{editingListing ? 'Edit Listing' : 'Add New Site'}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Domain</label>
                      <input type="text" placeholder="example.com" value={listingForm.domain} onChange={e => setListingForm({...listingForm, domain: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">DR (Domain Rating)</label>
                      <input type="number" placeholder="65" min="0" max="100" value={listingForm.dr} onChange={e => setListingForm({...listingForm, dr: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Monthly Traffic</label>
                      <input type="text" placeholder="50K" value={listingForm.traffic} onChange={e => setListingForm({...listingForm, traffic: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Niche / Category</label>
                      <input type="text" placeholder="Technology, Finance..." value={listingForm.niche} onChange={e => setListingForm({...listingForm, niche: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Price ($)</label>
                      <input type="number" placeholder="300" min="0" value={listingForm.price} onChange={e => setListingForm({...listingForm, price: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Turnaround</label>
                      <input type="text" placeholder="3 days" value={listingForm.turnaround} onChange={e => setListingForm({...listingForm, turnaround: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <div className="flex gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={listingForm.guestPost} onChange={e => setListingForm({...listingForm, guestPost: e.target.checked})} className="w-4 h-4 accent-purple-500" />
                      <span className="text-sm font-bold text-slate-300">Guest Post</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={listingForm.linkInsertion} onChange={e => setListingForm({...listingForm, linkInsertion: e.target.checked})} className="w-4 h-4 accent-purple-500" />
                      <span className="text-sm font-bold text-slate-300">Link Insertion</span>
                    </label>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button onClick={async () => {
                      if (!listingForm.domain || !listingForm.dr || !listingForm.price) { alert('Domain, DR and Price required!'); return; }
                      const data = { domain: listingForm.domain, dr: Number(listingForm.dr), traffic: listingForm.traffic, niche: listingForm.niche, price: Number(listingForm.price), turnaround: listingForm.turnaround, guestPost: listingForm.guestPost, linkInsertion: listingForm.linkInsertion };
                      try {
                        if (editingListing) {
                          await updateMarketplaceListingInSupabase(editingListing.id, data);
                          setListings(listings.map(l => l.id === editingListing.id ? { ...data, id: editingListing.id } : l));
                        } else {
                          const id = await saveMarketplaceListingToSupabase(data);
                          setListings([...listings, { ...data, id }]);
                        }
                        setShowListingForm(false); setEditingListing(null); setListingForm({ domain: '', dr: '', traffic: '', niche: '', price: '', turnaround: '', guestPost: true, linkInsertion: true });
                        alert('Saved to Supabase!');
                      } catch (e: any) { alert('Supabase Error: ' + (e?.message || JSON.stringify(e))); }
                    }} className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-bold transition-all">Save</button>
                    <button onClick={() => { setShowListingForm(false); setEditingListing(null); }} className="glass px-8 py-3 rounded-lg font-bold">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            <div className="glass rounded-xl overflow-hidden">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b border-white/5 text-xs font-black uppercase text-slate-400">
                <span>Domain</span><span>DR</span><span>Traffic</span><span>Niche</span><span>Price</span><span />
              </div>
              {listings.length === 0 ? (
                <p className="text-center text-slate-400 py-12">No listings yet. Click "Add Site" to add one.</p>
              ) : listings.map(l => (
                <div key={l.id} className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 py-4 border-b border-white/5 hover:bg-white/[0.02] transition-all">
                  <span className="font-bold text-white truncate">{l.domain}</span>
                  <span className="text-teal-400 font-black">{l.dr}</span>
                  <span className="text-slate-300 text-sm">{l.traffic}</span>
                  <span className="text-purple-400 text-sm">{l.niche}</span>
                  <span className="text-emerald-400 font-bold">${l.price}</span>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditingListing(l); setListingForm({ domain: l.domain, dr: String(l.dr), traffic: l.traffic, niche: l.niche, price: String(l.price), turnaround: l.turnaround || '', guestPost: l.guestPost ?? true, linkInsertion: l.linkInsertion ?? true }); setShowListingForm(true); }} className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-3 py-1 rounded-lg text-xs font-bold transition-all">Edit</button>
                    <button onClick={async () => { if (confirm('Delete this listing?')) { try { await deleteMarketplaceListingFromSupabase(l.id); setListings(listings.filter(x => x.id !== l.id)); } catch (error: any) { alert('Supabase Error: ' + error.message); } } }} className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1 rounded-lg text-xs font-bold transition-all">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'redirects' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <div className="mb-8">
              <h2 className="text-3xl font-black mb-1">URL Redirects</h2>
              <p className="text-slate-400 text-sm">Redirect any old or custom URL to another page on your site.</p>
            </div>

            {/* Add form */}
            <div className="bg-slate-900/50 p-6 rounded-xl border border-purple-500/30 mb-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-purple-400 mb-4">Add New Redirect</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">From (old URL)</label>
                  <div className="flex items-center gap-2 bg-slate-900 border border-white/10 rounded-lg px-3 py-2.5 focus-within:border-purple-500 transition-all">
                    <span className="text-slate-500 text-sm">/</span>
                    <input
                      type="text" placeholder="old-page-url"
                      value={redirectFrom}
                      onChange={e => { setRedirectFrom(e.target.value.replace(/^\//,'')); setRedirectError(''); }}
                      className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">To (destination URL)</label>
                  <div className="flex items-center gap-2 bg-slate-900 border border-white/10 rounded-lg px-3 py-2.5 focus-within:border-purple-500 transition-all">
                    <span className="text-slate-500 text-sm">/</span>
                    <input
                      type="text" placeholder="new-page-url"
                      value={redirectTo}
                      onChange={e => { setRedirectTo(e.target.value.replace(/^\//,'')); setRedirectError(''); }}
                      className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
              {redirectError && <p className="text-red-400 text-xs font-bold mb-3">{redirectError}</p>}
              <button
                onClick={() => {
                  const from = redirectFrom.trim().replace(/^\//, '');
                  const to = redirectTo.trim().replace(/^\//, '');
                  if (!from || !to) { setRedirectError('Both fields are required.'); return; }
                  if (from === to) { setRedirectError('From and To cannot be the same.'); return; }
                  if (redirects.some(r => r.from === from)) { setRedirectError(`"/${from}" already has a redirect.`); return; }
                  const updated = [...redirects, { id: Date.now().toString(), from, to }];
                  setRedirects(updated);
                  localStorage.setItem('siteRedirects', JSON.stringify(updated));
                  setRedirectFrom(''); setRedirectTo('');
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-6 py-2.5 rounded-lg font-bold text-sm transition-all"
              >
                Add Redirect
              </button>
            </div>

            {/* List */}
            {redirects.length === 0 ? (
              <p className="text-slate-400 text-center py-12">No redirects yet.</p>
            ) : (
              <div className="glass rounded-xl overflow-hidden">
                <div className="grid grid-cols-[1fr_1fr_auto] gap-4 px-6 py-3 border-b border-white/5 text-xs font-black uppercase text-slate-400">
                  <span>From</span><span>To</span><span />
                </div>
                {redirects.map(r => (
                  <div key={r.id} className="grid grid-cols-[1fr_1fr_auto] gap-4 items-center px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-all">
                    <span className="font-mono text-sm text-red-400">/{r.from}</span>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                      <span className="font-mono text-sm text-emerald-400">/{r.to}</span>
                    </div>
                    <button
                      onClick={() => {
                        const updated = redirects.filter(x => x.id !== r.id);
                        setRedirects(updated);
                        localStorage.setItem('siteRedirects', JSON.stringify(updated));
                      }}
                      className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1 rounded-lg text-xs font-bold transition-all"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'team' && (
          <div className="glass p-8 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <h2 className="text-3xl font-black">Team Members</h2>
              <button
                onClick={() => {
                  setShowTeamForm(true);
                  setEditingTeam(null);
                  setTeamForm({ name: '', role: '', slug: '', bio: '', image: '', linkedin: '', twitter: '' });
                  setTeamImage('');
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Member
              </button>
            </div>

            {showTeamForm && (
              <div className="bg-slate-900/50 p-8 rounded-xl mb-8 border border-purple-500/30">
                <h3 className="text-xl font-bold mb-6">{editingTeam ? 'Edit Member' : 'Add Team Member'}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Name</label>
                      <input type="text" placeholder="Full name" value={teamForm.name} onChange={(e) => setTeamForm({...teamForm, name: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Role</label>
                      <input type="text" placeholder="Job title" value={teamForm.role} onChange={(e) => setTeamForm({...teamForm, role: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">Bio</label>
                    <textarea placeholder="Team member bio" value={teamForm.bio} onChange={(e) => setTeamForm({...teamForm, bio: e.target.value})} rows={3} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                  </div>
                  <SlugField
                    slug={(teamForm as any).slug || ''}
                    onChange={s => setTeamForm({...teamForm, slug: s} as any)}
                    prefix="/team"
                    existingSlugs={teamMembers.filter(t => t.id !== editingTeam?.id).map((t: any) => t.slug || toSlug(t.name))}
                  />
                  <ImageUploadField 
                    image={teamImage}
                    onImageChange={(img) => {setTeamImage(img); setTeamForm({...teamForm, image: img});}}
                    onImageRemove={() => {setTeamImage(''); setTeamForm({...teamForm, image: ''});}}
                    label="Profile Image"
                    aspect="square"
                    folder="team"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">LinkedIn</label>
                      <input type="text" placeholder="LinkedIn URL" value={teamForm.linkedin} onChange={(e) => setTeamForm({...teamForm, linkedin: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-2">Twitter</label>
                      <input type="text" placeholder="Twitter URL" value={teamForm.twitter} onChange={(e) => setTeamForm({...teamForm, twitter: e.target.value})} className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button onClick={saveTeam} className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-bold transition-all">Save Member</button>
                    <button onClick={() => {setShowTeamForm(false); setTeamImage('');}} className="glass px-8 py-3 rounded-lg font-bold">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((m) => (
                <div key={m.id} className="p-6 bg-slate-900/30 rounded-lg border border-white/5 hover:border-white/10 transition-all text-center">
                  {m.image && <img src={m.image} alt={m.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-purple-500/30" />}
                  <h3 className="font-bold text-lg">{m.name}</h3>
                  <p className="text-sm text-purple-400 font-bold mt-1">{m.role}</p>
                  <p className="text-xs text-slate-400 mt-3 leading-relaxed">{m.bio}</p>
                  <div className="flex gap-2 justify-center mt-4">
                    <button onClick={() => editTeam(m)} className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-3 py-1 rounded-lg text-xs font-bold transition-all">Edit</button>
                    <button onClick={() => deleteTeam(m.id)} className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1 rounded-lg text-xs font-bold transition-all">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
