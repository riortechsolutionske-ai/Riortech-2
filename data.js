/*
 * Static content used across the site: services, portfolio, pricing
 * packages, testimonials, FAQs, team members and blog posts.
 *
 * PORTFOLIO and PACKAGES start out as copies of their *_SEED arrays and
 * are replaced in place by firebase-admin.js once live Firestore data is
 * available, so other modules should always read from PORTFOLIO/PACKAGES
 * (not the _SEED constants) after the app has initialized.
 */

/* ================= DATA ================= */

const SERVICES = [
  {id:'web-design', cat:'Web', icon:'fa-solid fa-globe', title:'Website Design & Development', img:'https://picsum.photos/id/0/700/500',
   desc:'Custom-built, fast-loading websites tailored to your brand and business goals.',
   features:['Mobile-first responsive design','Up to 8 custom pages','SEO-ready structure','Free domain (1 year)'],
   price:14000},
  {id:'ecommerce', cat:'Web', icon:'fa-solid fa-cart-shopping', title:'E-Commerce Development', img:'https://picsum.photos/id/26/700/500',
   desc:'Full online stores with product catalogs, cart and checkout built in.',
   features:['Unlimited products','Cart & WhatsApp checkout','Inventory sync','Secure payment-ready'],
   price:26000},
  {id:'branding', cat:'Brand', icon:'fa-solid fa-palette', title:'Branding & Logo Design', img:'https://picsum.photos/id/48/700/500',
   desc:'Distinctive brand identities — logo, colors, typography and brand guide.',
   features:['3 logo concepts','Full brand guideline','Business card design','Source files included'],
   price:8000},
  {id:'graphic-design', cat:'Brand', icon:'fa-solid fa-brush', title:'Graphic Design', img:'https://picsum.photos/id/60/700/500',
   desc:'Flyers, social posts, banners and print material that stay on-brand.',
   features:['Unlimited revisions','Social media templates','Print-ready files','48hr turnaround'],
   price:5000},
  {id:'digital-marketing', cat:'Marketing', icon:'fa-solid fa-bullhorn', title:'Digital Marketing', img:'https://picsum.photos/id/96/700/500',
   desc:'Full-funnel campaigns across Google, Meta and beyond.',
   features:['Campaign strategy','Ad creative & copy','Monthly performance report','Budget management'],
   price:12000},
  {id:'social-media', cat:'Marketing', icon:'fa-solid fa-hashtag', title:'Social Media Management', img:'https://picsum.photos/id/106/700/500',
   desc:'Consistent, on-brand content that keeps your audience engaged.',
   features:['12 posts / month','Content calendar','Community management','Monthly analytics'],
   price:10000},
  {id:'seo', cat:'Marketing', icon:'fa-solid fa-magnifying-glass-chart', title:'SEO Optimization', img:'https://picsum.photos/id/119/700/500',
   desc:'Rank higher on Google and get found by ready-to-buy customers.',
   features:['Technical SEO audit','Keyword research','On-page optimization','Monthly ranking report'],
   price:9000},
  {id:'growth-strategy', cat:'Marketing', icon:'fa-solid fa-chart-line', title:'Business Growth Strategy', img:'https://picsum.photos/id/180/700/500',
   desc:'A clear roadmap to scale your revenue, backed by real data.',
   features:['Market & competitor analysis','90-day growth plan','KPI dashboard','Monthly strategy call'],
   price:15000},
  {id:'whatsapp-business', cat:'Automation', icon:'fa-brands fa-whatsapp', title:'WhatsApp Business Setup', img:'https://picsum.photos/id/201/700/500',
   desc:'Turn WhatsApp into a full storefront with automated replies and catalogs.',
   features:['Business profile setup','Product catalog','Automated greetings & replies','Order form integration'],
   price:6000},
  {id:'inventory', cat:'Systems', icon:'fa-solid fa-boxes-stacked', title:'Inventory Management System', img:'https://picsum.photos/id/225/700/500',
   desc:'Real-time stock tracking across single or multiple branches.',
   features:['Multi-branch support','Low-stock alerts','Supplier tracking','Reports & exports'],
   price:22000},
  {id:'pos', cat:'Systems', icon:'fa-solid fa-cash-register', title:'Point of Sale System', img:'https://picsum.photos/id/250/700/500',
   desc:'Fast, reliable checkout built for retail, restaurants and salons.',
   features:['Offline-ready mode','Receipt printing','Sales analytics','Staff accounts'],
   price:24000},
  {id:'school-mgmt', cat:'Systems', icon:'fa-solid fa-school', title:'School Management System', img:'https://picsum.photos/id/26/700/500',
   desc:'Manage students, fees, grades and communication in one place.',
   features:['Student & fee records','Grading & report cards','Parent communication','Attendance tracking'],
   price:28000},
  {id:'ai-automation', cat:'Automation', icon:'fa-solid fa-robot', title:'AI Automation', img:'https://picsum.photos/id/60/700/500',
   desc:'AI-powered chat, support and workflow automation that saves hours weekly.',
   features:['AI customer support bot','Workflow automation','Lead qualification','Monthly optimization'],
   price:18000},
  {id:'custom-software', cat:'Systems', icon:'fa-solid fa-code', title:'Custom Business Software', img:'https://picsum.photos/id/96/700/500',
   desc:'Bespoke tools built around exactly how your business operates.',
   features:['Requirements workshop','Custom-built features','Staff training included','Ongoing support'],
   price:35000},
  {id:'domain', cat:'Hosting', icon:'fa-solid fa-at', title:'Domain Registration', img:'https://picsum.photos/id/119/700/500',
   desc:'Secure the perfect .com / .co.ke domain for your brand.',
   features:['.com / .co.ke / .africa','1-year registration','DNS setup included','Renewal reminders'],
   price:1500},
  {id:'hosting', cat:'Hosting', icon:'fa-solid fa-server', title:'Web Hosting', img:'https://picsum.photos/id/180/700/500',
   desc:'Fast, secure hosting with 99.9% uptime and daily backups.',
   features:['SSD-powered servers','Free SSL certificate','Daily backups','24/7 monitoring'],
   price:6000},
  {id:'maintenance', cat:'Hosting', icon:'fa-solid fa-screwdriver-wrench', title:'Website Maintenance', img:'https://picsum.photos/id/201/700/500',
   desc:'Keep your site fast, secure and up to date, month after month.',
   features:['Security updates','Content updates','Performance monitoring','Priority support'],
   price:4000},
  {id:'consultancy', cat:'Marketing', icon:'fa-solid fa-people-arrows', title:'Tech Consultation', img:'https://picsum.photos/id/225/700/500',
   desc:'Not sure where to start? Get expert guidance on your digital strategy.',
   features:['1-on-1 strategy session','Tech stack recommendations','Budget planning','Written action plan'],
   price:3000},
];
const SERVICE_CATS = ['All', ...new Set(SERVICES.map(s=>s.cat))];

const PORTFOLIO_SEED = [
  {id:1,title:'Savanna Foods E-Commerce',cat:'E-Commerce',industry:'Food & Beverage',tech:['Website','E-Commerce','SEO'],img:'https://picsum.photos/id/292/700/560',desc:'A full online store for a Nairobi-based snack brand, complete with cart and WhatsApp checkout, boosting online orders by 210% in 3 months.'},
  {id:2,title:'EduLink School Portal',cat:'Systems',industry:'Education',tech:['School System','Web App'],img:'https://picsum.photos/id/24/700/560',desc:'A school management system handling fees, grading and parent communication for a 600-student institution.'},
  {id:3,title:'Kilimani Retail POS',cat:'Systems',industry:'Retail',tech:['POS','Inventory'],img:'https://picsum.photos/id/26/700/560',desc:'A multi-branch POS and inventory system syncing stock across 4 retail locations in real time.'},
  {id:4,title:'Zuka Fashion Rebrand',cat:'Branding',industry:'Fashion',tech:['Branding','Logo Design','Social Media'],img:'https://picsum.photos/id/48/700/560',desc:'Complete brand identity refresh — logo, packaging and social templates — for a growing fashion label.'},
  {id:5,title:'PesaPay Landing Experience',cat:'Web',industry:'Fintech',tech:['Website','UI/UX'],img:'https://picsum.photos/id/60/700/560',desc:'A premium marketing site for a fintech startup, built for speed and investor-ready polish.'},
  {id:6,title:'Mombasa Logistics Dashboard',cat:'Systems',industry:'Logistics',tech:['Custom Software','Dashboard'],img:'https://picsum.photos/id/96/700/560',desc:'A custom dispatch and fleet-tracking dashboard built around the client\'s exact operations.'},
  {id:7,title:'Nairobi Traders Co. SEO',cat:'Marketing',industry:'Wholesale',tech:['SEO','Digital Marketing'],img:'https://picsum.photos/id/106/700/560',desc:'A 6-month SEO and Google Ads engagement that tripled organic search traffic.'},
  {id:8,title:'Amani Clinic WhatsApp Bot',cat:'Automation',industry:'Healthcare',tech:['WhatsApp Automation','AI'],img:'https://picsum.photos/id/119/700/560',desc:'An automated WhatsApp booking assistant that cut missed appointments by 40%.'},
  {id:9,title:'Highlands Coffee Co. Website',cat:'Web',industry:'Retail',tech:['Website','Branding'],img:'https://picsum.photos/id/180/700/560',desc:'A warm, story-driven website for a specialty coffee roastery, paired with new packaging design.'},
];
/* Live, mutable copies — these get overwritten the moment Firestore data
   arrives. Until then (or if Firestore is unreachable), the seed data above
   displays so the site is never empty. */
let PORTFOLIO = [...PORTFOLIO_SEED];

const PACKAGES_SEED = [
  {name:'Basic',price:9000,desc:'For getting a simple presence online fast.',popular:false,
   incl:['3-page responsive website','1 free domain (.co.ke)','Basic SEO setup','Contact form','5 business email accounts','7-day delivery'],
   excl:['Custom design','E-commerce / cart','Admin dashboard']},
  {name:'Standard',price:14000,desc:'A polished site with room to grow.',popular:false,
   incl:['5-page custom-designed website','Free domain + hosting (1 yr)','Standard SEO setup','WhatsApp integration','Google Maps & analytics','7-day delivery'],
   excl:['E-commerce / cart','Admin dashboard']},
  {name:'Professional',price:20000,desc:'Best for businesses ready to sell online.',popular:true,
   incl:['8-page custom website','E-commerce with cart & WhatsApp checkout','Advanced SEO setup','Admin dashboard access','Blog setup','10-day delivery'],
   excl:[]},
  {name:'Premium',price:26000,desc:'The complete growth package.',popular:false,
   incl:['Unlimited pages','Full e-commerce + inventory sync','Advanced SEO + 1-month ads management','Dedicated account manager','Priority support','14-day delivery'],
   excl:[]},
];
let PACKAGES = PACKAGES_SEED.map((p,i)=>({...p, order:i}));

const TESTIMONIALS = [
  {name:'Grace Njoroge',role:'Owner, Savanna Foods',avatar:'https://i.pravatar.cc/100?img=47',stars:5,quote:'Our online orders more than doubled within weeks of launching the new site. The WhatsApp checkout is genius for our customers.'},
  {name:'Brian Otieno',role:'Director, EduLink Schools',avatar:'https://i.pravatar.cc/100?img=12',stars:5,quote:'The school management system saved our admin team hours every week. Support has been fast and genuinely helpful.'},
  {name:'Amina Hassan',role:'Founder, Zuka Fashion',avatar:'https://i.pravatar.cc/100?img=32',stars:5,quote:'Riortech understood our brand instantly. The new identity and site finally look as premium as our products.'},
  {name:'Kevin Mwangi',role:'Manager, Kilimani Retail',avatar:'https://i.pravatar.cc/100?img=15',stars:4,quote:'Managing stock across 4 branches used to be chaos. Now it is all in one dashboard, updated in real time.'},
  {name:'Faith Wambui',role:'CEO, PesaPay',avatar:'https://i.pravatar.cc/100?img=44',stars:5,quote:'Professional, fast and genuinely invested in our growth. Our investors were impressed with the new site.'},
];

const HOME_FAQ = [
  {q:'How long does a typical website take to build?',a:'Most websites are delivered within 5–14 days depending on the package and complexity. E-commerce and custom systems may take slightly longer.'},
  {q:'Do I need to pay online?',a:'No. Checkout happens over WhatsApp — you add services to your cart, review the total, and we confirm payment details directly with you.'},
  {q:'Can I request changes after the site is live?',a:'Yes. All packages include a revision window, and our Maintenance service covers ongoing updates after launch.'},
  {q:'Do you work with businesses outside Nairobi?',a:'Absolutely — we work with clients across Kenya and beyond. Everything from briefing to delivery can be done remotely over WhatsApp and email.'},
  {q:'Can you help even if I don\'t have a logo or brand yet?',a:'Yes — our Branding & Logo Design service can build your visual identity from scratch before we design your website.'},
];
const PRICING_FAQ = [
  {q:'What happens after I place an order?',a:'You\'ll receive a WhatsApp message summarizing your order. Our team confirms details, requests a 50% deposit, and begins work immediately.'},
  {q:'Can I upgrade my package later?',a:'Yes, you can upgrade at any time — we\'ll only charge the price difference between packages.'},
  {q:'Are there any hidden costs?',a:'No. The price shown is the full cost of the package. Optional add-ons like extra pages or premium plugins are quoted upfront.'},
  {q:'Do prices include hosting and domain?',a:'Standard package and above include a free domain and first-year hosting. Basic package can add these for a small fee.'},
];
const CONTACT_FAQ = [
  {q:'What is the fastest way to reach you?',a:'WhatsApp — most messages are answered within 10 minutes during business hours.'},
  {q:'Do you offer free consultations?',a:'Yes, a first strategy call is free for any project above the Standard package.'},
  {q:'Can we meet in person?',a:'Yes, our Nairobi office in Kilimani is open for client meetings by appointment.'},
];

const TEAM = [
  {name:'Daniel Kiptoo',role:'Founder & Lead Developer',img:'https://i.pravatar.cc/300?img=68'},
  {name:'Sarah Achieng',role:'Head of Design',img:'https://i.pravatar.cc/300?img=45'},
  {name:'Peter Mutua',role:'Digital Marketing Lead',img:'https://i.pravatar.cc/300?img=53'},
  {name:'Linda Chebet',role:'Client Success Manager',img:'https://i.pravatar.cc/300?img=48'},
];

const BLOG = [
  {id:1,title:'5 Signs Your Business Website Is Losing You Customers',cat:'Web Design',date:'Jun 12, 2026',read:'6 min read',img:'https://picsum.photos/id/48/700/440',excerpt:'From slow load times to missing WhatsApp links — here are the fixes that matter most.'},
  {id:2,title:'Why Every Kenyan Retailer Needs a POS System in 2026',cat:'Business Systems',date:'May 28, 2026',read:'5 min read',img:'https://picsum.photos/id/96/700/440',excerpt:'Manual stock-taking is costing you more than you think. Here is the real ROI of a POS system.'},
  {id:3,title:'WhatsApp Automation: Your 24/7 Sales Assistant',cat:'Automation',date:'May 14, 2026',read:'4 min read',img:'https://picsum.photos/id/201/700/440',excerpt:'How automated replies and catalogs are turning WhatsApp into a genuine sales channel.'},
  {id:4,title:'SEO Basics Every Small Business Owner Should Know',cat:'Marketing',date:'Apr 30, 2026',read:'7 min read',img:'https://picsum.photos/id/119/700/440',excerpt:'You don\'t need an agency retainer to start ranking on Google. Start here.'},
  {id:5,title:'Branding on a Budget: What Actually Matters',cat:'Branding',date:'Apr 9, 2026',read:'5 min read',img:'https://picsum.photos/id/60/700/440',excerpt:'A strong brand isn\'t about spending more — it\'s about spending on the right things first.'},
  {id:6,title:'How AI Automation Is Changing Small Business Support',cat:'Automation',date:'Mar 22, 2026',read:'6 min read',img:'https://picsum.photos/id/180/700/440',excerpt:'Practical ways small teams are using AI to handle support without losing the personal touch.'},
];
const BLOG_CATS = ['All', ...new Set(BLOG.map(b=>b.cat))];

