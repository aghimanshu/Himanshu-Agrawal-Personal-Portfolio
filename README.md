Himanshu Agrawal — VS Code-style Portfolio

A developer portfolio designed to look and feel like a code editor. Built with plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

Lead Software Engineer | .NET, Azure, Microservices | HL7 FHIR · Pune, India

Features
IDE layout: title bar, menu bar, activity bar, sidebar, editor tabs, breadcrumbs, bottom panel, status bar.
Files as pages: home.tsx, about.html, projects.js, skills.json, experience.ts, contact.css, README.md and the resume tab.
Activity bar: Explorer, Search, Source Control, Download Resume, Copilot, Settings.
Search: finds text across projects, experience and skills.
Source Control: work history shown as a commit graph; the commit box emails you the message.
Download Resume: downloads Agrawal_Himanshu_Resume.pdf.
Command palette (Ctrl+P): commands and files, keyboard navigation.
Copilot panel: a chat that answers questions about projects, experience, skills, education and contact details. It is keyword-based, not a live AI.
Terminal / Problems / Output panel: a working terminal with commands (see below).
Settings panel:
7 colour themes: Himanshu Dark, Rosé Pine, Tokyo Night, Catppuccin, Nord, Gruvbox, Dracula
Modes: Zen, Presentation (larger text), Reduce Motion
Effects: animated background, custom cursor
Font size control and reset
Settings are saved in the browser (localStorage)
Animations: typing effect, count-up stats, animated skill bars, card hover effects, particle background.
Responsive: the sidebar and Copilot collapse on small screens.
Run it

Quickest: double-click index.html. The resume download works this way too.

Local server (recommended):

bash
npx serve .
# or
python3 -m http.server 8000

Then open http://localhost:8000.

Fonts (Syne and JetBrains Mono) load from Google Fonts. Offline, the site falls back to system fonts.

Project structure
himanshu-portfolio/
├── index.html                  Page shell
├── css/
│   └── style.css               All styles, animations, panels
├── js/
│   ├── data.js                 Your content: projects, experience, skills, themes, file list
│   ├── app.js                  Page views, Copilot answers, terminal, background animation
│   └── ui.js                   Activity bar, Search, Source Control, palette, settings, menus, shortcuts
├── assets/
│   └── Agrawal_Himanshu_Resume.pdf
└── README.md
Customise
What	Where
Email, phone, LinkedIn	js/data.js: the E, PH and LI constants at the top
Projects	js/data.js: the P array. Each entry is [title, category, tags, dates, description]. Categories: Healthcare, Logistics, Document AI, Enterprise, AI Builds
Experience	js/data.js: the X array. Each entry is [role, company, dates, location, bullets]
Skills	js/data.js: the SK object
Colour themes	js/data.js: the TH object. Order: background, sidebar, panel, text, muted, accent, accent 1, accent 2, accent 3, emoji
Files in the explorer	js/data.js: the FS array
Typing messages on the home page	js/app.js: the w array inside show()
Copilot answers	js/app.js: the KB array (pattern and answer)
Home page text and stats	js/app.js: V.home
About text	js/app.js: V.about
Resume file	Replace assets/Agrawal_Himanshu_Resume.pdf and keep the same name

To add a GitHub link, add another <a class=lk …> entry in V.contact in js/app.js, copying the LinkedIn one.

Keyboard shortcuts
Shortcut	Action
Ctrl + P	Command palette
Ctrl + Shift + C	Open or close Copilot
Ctrl + Shift + F	Search
Ctrl + Shift + G	Source Control
Ctrl + `	Toggle terminal
Ctrl + B	Toggle sidebar
F11	Fullscreen
Esc	Close palette, menus and settings
↑ / ↓	Move in the palette; terminal history

Some browsers reserve a few shortcuts (for example Ctrl+Shift+C). The same actions are available from the menu bar, activity bar and palette.

Terminal commands

help · whoami · about · skills · projects · exp · contact · ls · open <file> · theme <name> · clear

Deploy

It is a static site, so upload the whole folder as it is:

GitHub Pages: push to a repository, then Settings → Pages → deploy from the main branch.
Netlify: drag and drop the folder at app.netlify.com/drop.
Vercel: npx vercel in the folder.
Notes and limitations
The contact form and the Source Control commit box open your email app (mailto:). No data is stored on a server.
The Copilot is rule-based and only knows what is in the portfolio data.
The AI-labelled projects (CargoMind, MediAssist, ShipDocs, SmartScribe, SpendWise, StockSense) are marked "AI concept" because they have no dates or employer. Change the label in js/data.js if they are shipped work.
Settings are stored in the browser's localStorage. Use Settings → Reset Settings to clear them.
Tech

HTML5 · CSS3 (custom properties, grid, flexbox, keyframes) · Vanilla JavaScript · Canvas API · Google Fonts

© Himanshu Agrawal
