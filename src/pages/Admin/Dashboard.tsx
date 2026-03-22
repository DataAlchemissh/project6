import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  BookOpen, 
  Settings, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  MessageSquare
} from 'lucide-react';
import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';
import { PageContent, BlogPost, Service, SiteSettings, ContactMessage } from '../../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Pages', path: '/admin/pages', icon: FileText },
    { name: 'Services', path: '/admin/services', icon: Briefcase },
    { name: 'Blog', path: '/admin/blog', icon: BookOpen },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black border-r border-white/10 flex flex-col fixed inset-y-0">
        <div className="p-8 border-b border-white/10">
          <Link to="/" className="text-xl font-bold tracking-tighter uppercase">
            DHARAM <span className="text-[#D4AF37]">ASTRO GURU</span>
          </Link>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mt-1">Admin Panel</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                location.pathname === item.path ? "bg-[#D4AF37] text-black" : "text-white/50 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => logout().then(() => navigate('/'))}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-12">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="pages" element={<PagesManager />} />
          <Route path="services" element={<ServicesManager />} />
          <Route path="blog" element={<BlogManager />} />
          <Route path="messages" element={<MessagesManager />} />
          <Route path="settings" element={<SettingsManager />} />
        </Routes>
      </main>
    </div>
  );
}

function Overview() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Pages', value: '6', icon: FileText },
          { label: 'Active Services', value: '3', icon: Briefcase },
          { label: 'Blog Posts', value: '1', icon: BookOpen },
        ].map((stat, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <stat.icon className="w-8 h-8 text-[#D4AF37] mb-4" />
            <p className="text-white/50 text-sm font-medium uppercase tracking-widest">{stat.label}</p>
            <p className="text-4xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PagesManager() {
  const [pages, setPages] = useState<PageContent[]>([]);
  const [editingPage, setEditingPage] = useState<PageContent | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'pages'), (snap) => {
      setPages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as PageContent)));
    });
    return unsub;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;
    await updateDoc(doc(db, 'pages', editingPage.id), { ...editingPage });
    setEditingPage(null);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Pages</h1>
      
      {editingPage ? (
        <form onSubmit={handleSave} className="bg-white/5 border border-white/10 p-10 rounded-3xl space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Editing: {editingPage.title}</h2>
            <div className="flex gap-4">
              <button type="button" onClick={() => setEditingPage(null)} className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5">Cancel</button>
              <button type="submit" className="px-6 py-2 rounded-lg bg-[#D4AF37] text-black font-bold flex items-center gap-2"><Save className="w-4 h-4" /> Save Changes</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Meta Title (SEO)</label>
              <input 
                type="text" 
                value={editingPage.metaTitle || ''} 
                onChange={e => setEditingPage({ ...editingPage, metaTitle: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Meta Description (SEO)</label>
              <textarea 
                value={editingPage.metaDescription || ''} 
                onChange={e => setEditingPage({ ...editingPage, metaDescription: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-24"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Hero Title</label>
              <input 
                type="text" 
                value={editingPage.hero.title} 
                onChange={e => setEditingPage({ ...editingPage, hero: { ...editingPage.hero, title: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Hero Subtitle</label>
              <textarea 
                value={editingPage.hero.subtitle} 
                onChange={e => setEditingPage({ ...editingPage, hero: { ...editingPage.hero, subtitle: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-32"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Hero Background Image URL</label>
              <input 
                type="text" 
                value={editingPage.hero.backgroundImage} 
                onChange={e => setEditingPage({ ...editingPage, hero: { ...editingPage.hero, backgroundImage: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {pages.map(page => (
            <div key={page.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">{page.title}</h3>
                <p className="text-white/30 text-sm">Last updated: Just now</p>
              </div>
              <button 
                onClick={() => setEditingPage(page)}
                className="p-3 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black transition-all"
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'services'), (snap) => {
      setServices(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service)));
    });
    return unsub;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    await updateDoc(doc(db, 'services', editingService.id), { ...editingService });
    setEditingService(null);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Services</h1>
      
      {editingService ? (
        <form onSubmit={handleSave} className="bg-white/5 border border-white/10 p-10 rounded-3xl space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Editing: {editingService.name}</h2>
            <div className="flex gap-4">
              <button type="button" onClick={() => setEditingService(null)} className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5">Cancel</button>
              <button type="submit" className="px-6 py-2 rounded-lg bg-[#D4AF37] text-black font-bold flex items-center gap-2"><Save className="w-4 h-4" /> Save Changes</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Service Name</label>
              <input 
                type="text" 
                value={editingService.name} 
                onChange={e => setEditingService({ ...editingService, name: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Description</label>
              <textarea 
                value={editingService.description} 
                onChange={e => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-32"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Price</label>
              <input 
                type="text" 
                value={editingService.price} 
                onChange={e => setEditingService({ ...editingService, price: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {services.map(service => (
            <div key={service.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">{service.name}</h3>
                <p className="text-white/30 text-sm">{service.price}</p>
              </div>
              <button 
                onClick={() => setEditingService(service)}
                className="p-3 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black transition-all"
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'posts'), (snap) => {
      setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
    });
    return unsub;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    
    if (editingPost.id) {
      await updateDoc(doc(db, 'posts', editingPost.id), editingPost);
    } else {
      await addDoc(collection(db, 'posts'), {
        ...editingPost,
        date: new Date().toISOString(),
        author: 'Expert Astrologer',
      });
    }
    setEditingPost(null);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await deleteDoc(doc(db, 'posts', id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Blog</h1>
        <button 
          onClick={() => setEditingPost({ title: '', content: '', excerpt: '', slug: '', category: 'Astrology', image: '' })}
          className="bg-[#D4AF37] text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> New Post
        </button>
      </div>
      
      {editingPost ? (
        <form onSubmit={handleSave} className="bg-white/5 border border-white/10 p-10 rounded-3xl space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">{editingPost.id ? 'Edit Post' : 'New Post'}</h2>
            <div className="flex gap-4">
              <button type="button" onClick={() => setEditingPost(null)} className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5">Cancel</button>
              <button type="submit" className="px-6 py-2 rounded-lg bg-[#D4AF37] text-black font-bold flex items-center gap-2"><Save className="w-4 h-4" /> Save Post</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Meta Title (SEO)</label>
              <input 
                type="text" 
                value={editingPost.metaTitle || ''} 
                onChange={e => setEditingPost({ ...editingPost, metaTitle: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Meta Description (SEO)</label>
              <textarea 
                value={editingPost.metaDescription || ''} 
                onChange={e => setEditingPost({ ...editingPost, metaDescription: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-24"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Title</label>
              <input 
                type="text" 
                value={editingPost.title} 
                onChange={e => setEditingPost({ ...editingPost, title: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Slug</label>
              <input 
                type="text" 
                value={editingPost.slug} 
                onChange={e => setEditingPost({ ...editingPost, slug: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Excerpt</label>
              <textarea 
                value={editingPost.excerpt} 
                onChange={e => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-24"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Content (Markdown)</label>
              <textarea 
                value={editingPost.content} 
                onChange={e => setEditingPost({ ...editingPost, content: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none h-64"
                required
              />
            </div>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {posts.map(post => (
            <div key={post.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">{post.title}</h3>
                <p className="text-white/30 text-sm">{post.category} • {new Date(post.date).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setEditingPost(post)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-red-500 hover:text-white transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MessagesManager() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'messages'), (snap) => {
      setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactMessage)));
    });
    return unsub;
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Messages</h1>
      <div className="grid grid-cols-1 gap-6">
        {messages.length === 0 ? (
          <p className="text-white/30">No messages yet.</p>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold">{msg.name}</h3>
                  <p className="text-[#D4AF37]">{msg.email} • {msg.phone}</p>
                </div>
                <p className="text-white/30 text-sm">{new Date(msg.timestamp).toLocaleString()}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-6 bg-black/30 rounded-2xl border border-white/5">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Date of Birth</p>
                  <p className="font-medium text-white/80">{msg.dob || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Subject</p>
                  <p className="font-medium text-white/80">{msg.subject || 'N/A'}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">Problem Description</p>
                <p className="text-white/70 leading-relaxed bg-black/20 p-6 rounded-2xl border border-white/5 italic">
                  "{msg.problem || msg.message}"
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function SettingsManager() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'global'), (doc) => {
      if (doc.exists()) setSettings(doc.data() as SiteSettings);
    });
    return unsub;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await updateDoc(doc(db, 'settings', 'global'), { ...settings });
    alert('Settings saved!');
  };

  if (!settings) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Site Settings</h1>
      <form onSubmit={handleSave} className="bg-white/5 border border-white/10 p-10 rounded-3xl space-y-12">
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Settings className="w-5 h-5 text-[#D4AF37]" /> Appearance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Primary Color (Gold)</label>
              <input 
                type="color" 
                value={settings.theme.primaryColor} 
                onChange={e => setSettings({ ...settings, theme: { ...settings.theme, primaryColor: e.target.value } })}
                className="w-full h-12 bg-black border border-white/10 rounded-xl p-1 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Secondary Color (Dark)</label>
              <input 
                type="color" 
                value={settings.theme.secondaryColor} 
                onChange={e => setSettings({ ...settings, theme: { ...settings.theme, secondaryColor: e.target.value } })}
                className="w-full h-12 bg-black border border-white/10 rounded-xl p-1 focus:border-[#D4AF37] outline-none"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-[#D4AF37]" /> Contact & Social</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Email Address</label>
              <input 
                type="email" 
                value={settings.contactInfo.email} 
                onChange={e => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, email: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Phone Number</label>
              <input 
                type="text" 
                value={settings.contactInfo.phone} 
                onChange={e => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, phone: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">WhatsApp Number (with country code)</label>
              <input 
                type="text" 
                value={settings.contactInfo.whatsapp || ''} 
                onChange={e => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, whatsapp: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
                placeholder="919876543210"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Instagram URL</label>
              <input 
                type="text" 
                value={settings.socialLinks.instagram} 
                onChange={e => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, instagram: e.target.value } })}
                className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none"
              />
            </div>
          </div>
        </section>

        <button type="submit" className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#B8962E] transition-all">
          <Save className="w-5 h-5" /> Save Global Settings
        </button>
      </form>
    </div>
  );
}
