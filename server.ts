import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';

// Simple in-memory mock database for demo purposes
// In a real application, replace with mongoose/MongoDB
const db = {
  leads: [] as any[],
  contacts: [] as any[],
  audits: [] as any[],
  posts: [
    {
      slug: 'facebook-ad-mistakes-ghana',
      title: '5 Facebook Ad Mistakes Killing Your Budget in Ghana',
      category: 'Facebook Ads',
      excerpt: 'Are you running ads but not seeing results? Discover the top 5 mistakes Ghanaian SMEs make on Meta Ads.',
      content: '<p>Full content goes here...</p>',
      readTime: '5 min read',
      date: 'May 1, 2026'
    },
    {
      slug: 'page-1-google-30-days',
      title: 'How to Get Your Business on Page 1 of Google in 30 Days',
      category: 'SEO',
      excerpt: 'Learn the exact local SEO strategies we use to rank businesses in Accra and Tamale.',
      content: '<p>Full content goes here...</p>',
      readTime: '7 min read',
      date: 'April 28, 2026'
    },
    {
       slug: 'why-website-2025',
       title: 'Why Every Ghanaian Business Needs a Website in 2025',
       category: 'Business Growth',
       excerpt: 'Relying solely on Instagram is risky. Here is why owning your digital real estate is crucial.',
       content: '<p>Full content goes here...</p>',
       readTime: '4 min read',
       date: 'April 15, 2026'
    },
    {
       slug: 'ai-tools-save-smes-10-hours',
       title: 'AI Tools That Save SMEs 10 Hours Every Week',
       category: 'AI Tools',
       excerpt: 'Automate your customer service and lead generation with these proven AI tools.',
       content: '<p>Full content goes here...</p>',
       readTime: '6 min read',
       date: 'April 10, 2026'
    },
    {
       slug: 'branding-vs-marketing-ghana',
       title: "Branding vs Marketing: What Ghana's SMEs Get Wrong",
       category: 'Branding',
       excerpt: 'A logo is not a brand. Understand the core differences to elevate your business.',
       content: '<p>Full content goes here...</p>',
       readTime: '5 min read',
       date: 'March 25, 2026'
    },
    {
       slug: 'generate-100-leads-small-budget',
       title: 'How to Generate 100 Leads Per Month with a Small Budget',
       category: 'Business Growth',
       excerpt: 'No massive budget needed. Follow this simple framework to generate consistent leads.',
       content: '<p>Full content goes here...</p>',
       readTime: '8 min read',
       date: 'March 12, 2026'
    }
  ]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  // 1. LEAD CAPTURE API
  app.post('/api/leads', (req, res) => {
    const lead = { ...req.body, id: Date.now(), createdAt: new Date() };
    db.leads.push(lead);
    console.log('[API] New Lead Captured:', lead);
    
    // Simulate delays of email/WhatsApp integration
    setTimeout(() => {
      res.json({ success: true, message: 'Lead captured, notification sent.', leadId: lead.id });
    }, 500);
  });

  // 2. CONTACT FORM HANDLER
  app.post('/api/contact', (req, res) => {
    const contact = { ...req.body, id: Date.now(), createdAt: new Date() };
    db.contacts.push(contact);
    console.log('[API] New Contact Request:', contact);
    
    res.json({ success: true, message: 'Message sent successfully.' });
  });

  // 3. FREE AUDIT FORM
  app.post('/api/audit-request', (req, res) => {
    const audit = { ...req.body, id: Date.now(), createdAt: new Date() };
    db.audits.push(audit);
    console.log('[API] New Audit Request:', audit);
    
    res.json({ success: true, message: 'Audit requested, auto-response queued.' });
  });

  // 4. BLOG CMS
  app.get('/api/posts', (req, res) => {
    res.json({ success: true, posts: db.posts });
  });

  app.get('/api/posts/:slug', (req, res) => {
    const post = db.posts.find(p => p.slug === req.params.slug);
    if (post) {
      res.json({ success: true, post });
    } else {
      res.status(404).json({ success: false, message: 'Post not found' });
    }
  });

  app.post('/api/posts', (req, res) => {
    const newPost = { ...req.body, slug: req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    db.posts.push(newPost);
    res.json({ success: true, post: newPost });
  });

  // Vite Integration for Full-Stack structure
  if (process.env.NODE_ENV !== 'production') {
    console.log('Starting Vite development server...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve built static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
