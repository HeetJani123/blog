# Project File Reference

Complete guide to every file in your scrollytelling blog project.

## 📁 Project Structure

```
blog/
├── index.html              # Main HTML file - THE CONTENT
├── style.css               # All CSS styling - THE LOOK
├── script.js               # JavaScript code - THE INTERACTIVITY
├── README.md               # Full documentation
├── CUSTOMIZATION.md        # How to customize everything
├── QUICKSTART.md           # Get started in 60 seconds
└── FILE_REFERENCE.md       # This file - what each file does
```

## 📄 File Reference

### 1. **index.html** - The Content File

**What it contains:**
- Complete HTML5 structure
- All written content (text, paragraphs, lists)
- Section definitions with scroll triggers
- Background panel HTML structure
- Links to CSS and JavaScript files

**Key sections:**
- `<header>` - Title, byline, author
- `<main class="main-content">` - All sections
- `.sticky-panel` - Background visuals
- Footer with credits

**When to edit:**
- ✏️ Change title, author, dates
- ✏️ Modify article content
- ✏️ Add new sections
- ✏️ Change button text
- ✏️ Modify candidate info

**Do NOT edit:**
- ❌ CSS class names (unless you update CSS too)
- ❌ Script links at bottom
- ❌ `data-section` attributes without corresponding background item

**File size:** ~12 KB
**External resources:** Scrollama.js, AOS.js (from CDN)

---

### 2. **style.css** - The Styling File

**What it contains:**
- All CSS styling for the entire project
- Color definitions
- Font styles and sizes
- Animations and keyframes
- Layout and positioning
- Responsive design rules

**Key sections:**
- `/* GLOBAL STYLES */` - Basic styling
- `/* STICKY BACKGROUND PANEL */` - Background visuals
- `/* MAIN CONTENT */` - Page layout
- `/* SECTIONS */` - Content styling
- `/* HIRING BOX */` - Timer demo styling
- `/* ANIMATIONS */` - Keyframes
- `/* RESPONSIVE DESIGN */` - Mobile styles

**When to edit:**
- 🎨 Change colors
- 🎨 Modify fonts
- 🎨 Adjust spacing/padding
- 🎨 Change animation speeds
- 🎨 Update button styles

**Do NOT edit:**
- ❌ CSS class names (unless you update HTML too)
- ❌ Remove animation keyframes unless you don't want animations

**File size:** ~15 KB
**No external resources**

**Animation Keyframes:**
- `shake` - Timer box shake effect
- `codeBlockPulse` - Code block animation
- `blackBoxGlow` - Black box animation
- `clockSpin` - Timer clock spinning
- `circleDrop` - Funnel circle animation
- `nodeFloat` - Conclusion nodes floating
- `fadeInBackground` - Background fade transitions

---

### 3. **script.js** - The JavaScript File

**What it contains:**
- Scrollama.js integration (scroll triggers)
- AOS.js initialization (on-scroll animations)
- Timer demo functionality
- Shake animation triggers
- Sound effect generation
- Parallax effects
- Accessibility enhancements
- Performance optimizations

**Key functions:**
- `handleSectionEnter()` - Trigger background changes
- `startSimulation()` - Start timer demo
- `updateTimer()` - Count down timer
- `endSimulation()` - Handle timer completion
- `playBuzzSound()` - Web Audio API buzz sound
- `triggerShakeAnimation()` - Shake animation trigger
- `updateParallax()` - Parallax scrolling effect

**When to edit:**
- ⚙️ Change timer duration (30 seconds)
- ⚙️ Change reject threshold (3 seconds)
- ⚙️ Disable shake animation
- ⚙️ Disable sound effects
- ⚙️ Add new scroll triggers
- ⚙️ Modify animation delays

**Do NOT edit:**
- ❌ Scrollama selector unless you know what you're doing
- ❌ Remove library initialization code

**File size:** ~9 KB
**External resources:** Scrollama.js, AOS.js (from CDN)

**Important Variables:**
- `REJECT_THRESHOLD = 3` - Seconds to reject
- `timeLeft = 30` - Timer duration
- `DEBUG = false` - Debug mode toggle

---

### 4. **README.md** - Full Documentation

**What it contains:**
- Project overview and features
- Technology stack explanation
- How to use the project
- Browser compatibility
- Customization guide
- Performance tips
- Accessibility information
- Common issues and solutions
- Learning resources
- Next steps for enhancement

**When to read:**
- 📖 First time opening the project
- 📖 Understanding features
- 📖 Learning about technologies
- 📖 Troubleshooting issues
- 📖 Finding learning resources

**File size:** ~12 KB

---

### 5. **CUSTOMIZATION.md** - Quick Customization Reference

**What it contains:**
- Copy-paste code snippets for common changes
- Step-by-step customization examples
- Color palette suggestions
- Animation modification guide
- Layout adjustment examples
- Common mistakes to avoid

**When to use:**
- 🛠️ Change colors quickly
- 🛠️ Add new sections
- 🛠️ Modify timer settings
- 🛠️ Adjust animations
- 🛠️ Change fonts

**File size:** ~8 KB

**Best for:**
- Quick reference
- Copy-paste solutions
- Understanding patterns

---

### 6. **QUICKSTART.md** - Get Started Immediately

**What it contains:**
- 60-second startup instructions
- First customization steps
- Feature testing guide
- Troubleshooting tips
- Common questions answered

**When to use:**
- 🚀 First time running the project
- 🚀 Quick help
- 🚀 Testing features
- 🚀 Getting unstuck

**File size:** ~6 KB

**Best for:**
- Complete beginners
- Quick reference
- Fast customizations

---

### 7. **FILE_REFERENCE.md** - This File

**What it contains:**
- Description of every file
- What to edit in each file
- What NOT to edit
- File relationships
- Dependencies

**When to use:**
- 📚 Understanding project structure
- 📚 Knowing which file to edit
- 📚 Understanding dependencies

**File size:** This file

---

## 🔗 File Dependencies & Relationships

```
index.html
    ├─ Loads: style.css
    ├─ Loads: script.js
    ├─ Uses: <link> to AOS CSS (CDN)
    ├─ Uses: <script> for Scrollama.js (CDN)
    └─ Uses: <script> for AOS.js (CDN)

style.css
    └─ Styles: All HTML elements from index.html

script.js
    ├─ Manipulates: HTML from index.html
    ├─ Requires: Scrollama.js library
    ├─ Requires: AOS.js library
    └─ Uses: Web Audio API (browser feature)

README.md
    └─ Explains: The entire project

CUSTOMIZATION.md
    └─ Provides: Code examples from HTML, CSS, JS

QUICKSTART.md
    └─ References: Both documentation and files
```

## 📊 Edit Frequency

**Most edits:**
1. `index.html` - Change content
2. `style.css` - Change colors/fonts
3. `script.js` - Change timers/settings

**Occasional edits:**
4. `README.md` - Update documentation
5. `CUSTOMIZATION.md` - Update guide
6. `QUICKSTART.md` - Update help text

## 🎯 Common Tasks & Which File to Edit

| Task | File |
|------|------|
| Change title | `index.html` |
| Change author | `index.html` |
| Change colors | `style.css` |
| Modify timer | `script.js` |
| Add section | `index.html` + `style.css` |
| Change button text | `index.html` |
| Disable animations | `style.css` or `script.js` |
| Change fonts | `style.css` |
| Adjust spacing | `style.css` |
| Modify timer threshold | `script.js` |
| Disable sound | `script.js` |

## 💾 File Sizes

```
index.html        ~12 KB
style.css         ~15 KB
script.js         ~9 KB
README.md         ~12 KB
CUSTOMIZATION.md  ~8 KB
QUICKSTART.md     ~6 KB
FILE_REFERENCE.md ~4 KB
────────────────────────
TOTAL             ~66 KB
```

(Plus ~200 KB of external libraries from CDN)

## 🔐 Read-Only Recommendations

Some files are better left mostly untouched:

- ✅ `README.md` - Safe to update with your own documentation
- ✅ `QUICKSTART.md` - Customize the guide for your version
- ✅ `CUSTOMIZATION.md` - Update with your specific options
- ⚠️ `index.html` - Edit content but keep structure
- ⚠️ `style.css` - Edit values but keep selectors
- ⚠️ `script.js` - Edit settings but keep functions

## 🚀 Deployment Notes

When deploying (uploading to web host):
1. Upload all `.html`, `.css`, `.js` files
2. Keep files in same folder (no subfolders needed)
3. Ensure `index.html` is named exactly right
4. Links to external libraries (CDN) will still work
5. No build process needed
6. No server-side code required

## 📱 File Compatibility

**Works on:**
- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

**Does NOT work on:**
- ❌ Internet Explorer (uses ES6 features)

## 🔄 Backup Recommendations

Before making big changes, keep backups:

```
Original/
├── index.html.backup
├── style.css.backup
├── script.js.backup
└── README.md.backup

Current/
├── index.html          (Edit this)
├── style.css
├── script.js
└── README.md
```

## 🐛 Debug Information

Each file has debug/help features:

**index.html:**
- Comments explaining sections
- `data-` attributes for scripting

**style.css:**
- Comments before each section
- Organized by feature area
- Animation variables

**script.js:**
- `DEBUG` flag for console logging
- Function comments
- Inline explanations
- Error handling with try-catch

## 📚 Learning Order

Recommended reading order:

1. **QUICKSTART.md** - Get it running
2. **index.html** - Understand the structure
3. **style.css** - See the styling
4. **script.js** - Learn the interactions
5. **README.md** - Deep dive into features
6. **CUSTOMIZATION.md** - Make changes
7. **This file** - Reference when confused

## ❓ Quick File Questions

**Q: Which file has the title?**
A: `index.html` - Look for `<h1 class="title">`

**Q: Where are the colors defined?**
A: `style.css` - Search for hex colors like `#e74c3c`

**Q: How do I change the timer?**
A: `script.js` - Change `let timeLeft = 30` and `const REJECT_THRESHOLD = 3`

**Q: Where's the animation code?**
A: `style.css` - Look for `@keyframes` sections

**Q: How do I add a new section?**
A: `index.html` - Add section with `data-section` attribute, then add corresponding background item

**Q: Where's the scroll trigger code?**
A: `script.js` - Look for `scroller.setup()` and `scrollama()`

---

## 🎓 Summary

| File | Purpose | Edit Frequency | Size |
|------|---------|-----------------|------|
| index.html | Content & structure | Often | 12 KB |
| style.css | Visual styling | Often | 15 KB |
| script.js | Interactivity | Sometimes | 9 KB |
| README.md | Full documentation | Rarely | 12 KB |
| CUSTOMIZATION.md | Quick reference | Rarely | 8 KB |
| QUICKSTART.md | Getting started | Rarely | 6 KB |

**Total Codebase:** ~66 KB (very lightweight!)

---

Now that you understand the file structure, you're ready to customize! 🎉

Next steps:
1. Read **QUICKSTART.md** to run it
2. Read **CUSTOMIZATION.md** to change it
3. Refer back here if confused
4. Check **README.md** for deep dives

Happy building! 🚀
