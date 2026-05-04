# Quick Customization Guide

A quick reference for common customizations to make to your scrollytelling blog.

## 1. Change the Title and Byline

**File: `index.html`**

```html
<!-- Find this in the <header> section -->
<h1 class="title">The Digital Mirror</h1>
<p class="byline">Exploring Bias in Artificial Intelligence and the Path to Ethical Code</p>
<p class="author">By a Curious Developer | May 2026</p>

<!-- Change to your content -->
<h1 class="title">Your Project Title</h1>
<p class="byline">Your subtitle here</p>
<p class="author">By Your Name | Date</p>
```

## 2. Change Color Scheme

**File: `style.css`**

### Red Theme (Current)
```css
Primary: #e74c3c
Secondary: #c0392b
Accent: #f39c12
```

### Blue Theme
```css
Primary: #3498db
Secondary: #2980b9
Accent: #1abc9c
```

To apply blue theme:
1. Replace `#e74c3c` → `#3498db`
2. Replace `#c0392b` → `#2980b9`
3. Replace `#f39c12` → `#1abc9c`

Quick find & replace in style.css:
- `#e74c3c` → Your primary color
- `#c0392b` → Your darker primary
- `#27ae60` → Your success color

## 3. Modify Timer Duration

**File: `script.js`**

```javascript
// Line ~130 - Change default timeout
let timeLeft = 30;  // Change 30 to 60 for 60 seconds

// Line ~126 - Change threshold for "too fast" reaction
const REJECT_THRESHOLD = 3;  // Change 3 to 5 for 5 seconds
```

## 4. Add a New Section with Background

### Step 1: Add HTML
```html
<!-- Add to index.html in <main> -->
<section class="section" data-section="mysection">
    <h2 class="section-title" data-aos="fade-up">My New Section</h2>
    <p class="section-text" data-aos="fade-up">
        My content here...
    </p>
</section>
```

### Step 2: Add Background Visual
```html
<!-- Add to index.html in .background-container -->
<div class="background-item" id="bg-mysection">
    <div class="visual-placeholder">
        <!-- Your visual -->
        <div style="font-size: 120px;">🎯</div>
    </div>
</div>
```

### Step 3: Style (Optional)
```css
/* Add to style.css */
#bg-mysection {
    background: linear-gradient(135deg, #ecf0f1 0%, #bdc3c7 100%);
}
```

That's it! The JavaScript will automatically handle the scroll trigger.

## 5. Customize Animations

### Change AOS Animation
```html
<!-- In index.html, modify data-aos attributes -->

<!-- Fade up -->
<p class="section-text" data-aos="fade-up">Content</p>

<!-- Fade down -->
<p class="section-text" data-aos="fade-down">Content</p>

<!-- Zoom in -->
<p class="section-text" data-aos="zoom-in">Content</p>

<!-- Flip -->
<p class="section-text" data-aos="flip-left">Content</p>

<!-- Change duration (in milliseconds) -->
<p class="section-text" data-aos="fade-up" data-aos-duration="1000">Content</p>

<!-- Add delay (in milliseconds) -->
<p class="section-text" data-aos="fade-up" data-aos-delay="200">Content</p>
```

### Change Keyframe Animation Duration
```css
/* In style.css - find @keyframes and modify duration */

/* Example: Make code block pulse faster */
@keyframes codeBlockPulse {
    0%, 100% {
        opacity: 0.9;
        transform: scale(1);
    }
    50% {
        opacity: 1;
        transform: scale(1.05);
    }
}

/* Change from 3s to 2s */
.code-block {
    animation: codeBlockPulse 2s ease-in-out infinite;  /* Was 3s */
}
```

## 6. Change Background Colors for Sections

### Normal Section
```css
.section {
    background-color: #ffffff;  /* Change to your color */
}
```

### Bias Section Warning Effect
```css
.bias-section.bias-active {
    background-color: #fff5f5;  /* Change to your warning color */
}
```

### Add gradient
```css
.section {
    background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
}
```

## 7. Modify Sticky Panel Background

**File: `style.css`**

```css
.sticky-panel {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
```

Change the gradient:
```css
.sticky-panel {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);  /* Purple */
}
```

Or solid color:
```css
.sticky-panel {
    background: #ecf0f1;  /* Light gray */
}
```

## 8. Adjust Content Width

**File: `style.css`**

```css
.main-content {
    max-width: 800px;  /* Change this value */
    margin: 0 auto;
    padding: 60px 40px;
}
```

Common widths:
- Narrow: `600px`
- Medium: `800px` (current)
- Wide: `1000px`
- Extra wide: `1200px`

## 9. Change Font Family

**File: `style.css`**

```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

Try these:
```css
/* Modern Sans */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Elegant Serif */
font-family: 'Georgia', 'Garamond', serif;

/* Monospace (for code) */
font-family: 'Courier New', 'Monaco', monospace;

/* Google Font - Add to HTML first */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
body {
    font-family: 'Inter', sans-serif;
}
```

## 10. Remove Timer Shake Animation

**File: `style.css`**

Find and modify:
```css
.hiring-box.shake {
    animation: shake 0.5s;  /* Remove or comment out this line */
}
```

Or in JavaScript, find `triggerShakeAnimation()` and comment it out:
```javascript
function endSimulation(outcome) {
    // ... other code ...
    case 'rejected_fast':
        timerMessage.textContent = '⚡ Rejected in ' + REJECT_THRESHOLD + ' seconds.';
        timerMessage.className = 'timer-message rejected-fast';
        playBuzzSound();
        // triggerShakeAnimation();  // Comment out this line
        break;
}
```

## 11. Disable Sound Effects

**File: `script.js`**

Find the `playBuzzSound()` function and modify:
```javascript
function playBuzzSound() {
    // Simply return to disable
    return;
    
    /* Rest of code below is ignored */
    try {
        // ... audio code ...
    }
}
```

Or comment out calls to `playBuzzSound()`:
```javascript
case 'too_slow':
    timerMessage.textContent = '⏰ Time\'s up!';
    // playBuzzSound();  // Comment this out
    break;
```

## 12. Change Button Colors

**File: `style.css`**

```css
/* Accept button - currently green */
.btn-accept {
    background: #27ae60;  /* Change to your color */
}
.btn-accept:hover {
    background: #229954;  /* Darker version */
}

/* Reject button - currently red */
.btn-reject {
    background: #e74c3c;
}
.btn-reject:hover {
    background: #c0392b;
}

/* Primary button - currently blue */
.btn-primary {
    background: linear-gradient(135deg, #3498db, #2980b9);
}
.btn-primary:hover:not(:disabled) {
    background: linear-gradient(135deg, #2980b9, #1a5276);
}
```

## 13. Change Content Text

**File: `index.html`**

Simply find any text in the `<section>` elements and replace:

```html
<!-- Find this -->
<p class="section-text">
    Imagine standing in front of a mirror...
</p>

<!-- Replace with this -->
<p class="section-text">
    Your text here...
</p>
```

To add emphasis:
```html
<!-- Use <em> or <strong> tags -->
<p class="section-text">
    This is <em>important</em> and this is <strong>very important</strong>.
</p>
```

## 14. Adjust Section Spacing

**File: `style.css`**

```css
.section {
    margin-bottom: 120px;  /* Space below each section */
    padding: 60px 0;       /* Space inside section */
}
```

Make spacing tighter:
```css
.section {
    margin-bottom: 60px;   /* Reduce from 120px */
    padding: 30px 0;       /* Reduce from 60px */
}
```

## 15. Enable/Disable Debug Mode

**File: `script.js`**

```javascript
const DEBUG = false;  // Change to true to see console logs

// With DEBUG = true, you'll see:
// [DEBUG] Scroll Position
// [DEBUG] Current Section
```

## Quick Checklist for Customization

- [ ] Update title and byline
- [ ] Change color scheme
- [ ] Update content text
- [ ] Adjust timer duration if needed
- [ ] Customize animations
- [ ] Test in mobile browser
- [ ] Check all links work
- [ ] Verify sound plays (or disable)
- [ ] Test timer functionality
- [ ] Verify background changes on scroll

## Common Mistakes to Avoid

❌ Don't: Change `data-section="name"` without updating corresponding `id="bg-name"`
✅ Do: Keep them matching (e.g., `data-section="intro"` → `id="bg-intro"`)

❌ Don't: Remove the Scrollama or AOS script tags
✅ Do: Keep external library scripts in HTML `<head>`

❌ Don't: Forget to save files after changes
✅ Do: Save and refresh browser (Ctrl+Shift+R for hard refresh)

❌ Don't: Change CSS class names without updating HTML
✅ Do: Keep HTML and CSS class names synchronized

❌ Don't: Forget to test on mobile
✅ Do: Use browser DevTools to test responsive design

## Need Help?

Check the `README.md` file for:
- Full feature descriptions
- Technology documentation links
- Browser compatibility info
- Learning resources

---

Happy customizing! 🎨
