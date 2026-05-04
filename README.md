# The Digital Mirror - Scrollytelling Blog

A professional, interactive scrollytelling website exploring AI bias and ethics. Built with HTML5, CSS3, Vanilla JavaScript, Scrollama.js, and AOS (Animate On Scroll).

## Project Structure

```
blog/
├── index.html          # Main HTML file with content and structure
├── style.css           # All styling and animations
├── script.js           # Interactive functionality and scroll triggers
└── README.md           # This file
```

## Features Implemented

### 1. **Sticky Background Panel**
- The background changes as you scroll through different sections
- Each section has its own visual (code block, black box, timer, warning, funnel, nodes)
- Smooth transitions between background states using Scrollama.js

### 2. **Interactive Hiring Simulation Timer**
- Click "Start Simulation" to begin a 30-second countdown
- **Reject within 3 seconds**: Triggers shake animation and buzz sound
- **Reject after 3 seconds**: Shows a different message
- **Accept anytime**: Shows acceptance message
- **Time runs out**: Demonstrates decision-making under pressure
- Demonstrates the complexity of rapid decision-making in hiring systems

### 3. **Shake Animation & Sound Effects**
- When rejecting too quickly, the hiring box shakes using CSS animations
- Browser Web Audio API creates a simple "buzz" sound effect
- Shake is triggered programmatically when conditions are met

### 4. **Funnel Visualization**
- CSS-based animated funnel showing circles flowing into a box
- Demonstrates how candidates flow through a system
- Represents disparate impact visually

### 5. **Bias Awareness Section**
- When scrolling to the "Bias" section, the background color subtly shifts to light red
- Creates a "warning" atmosphere for the bias content
- Smooth color transition using CSS

### 6. **Scroll-Triggered Animations**
- Uses **AOS (Animate On Scroll)** for element entrance animations
- Fade-up, zoom-in, and custom animations
- Staggered delays for visual interest

### 7. **Professional Layout**
- Single-column centered blog layout (max-width: 800px)
- Plenty of white space for readability
- Professional typography and spacing
- Responsive design for mobile devices

## Technologies Used

- **HTML5**: Semantic markup with proper structure
- **CSS3**: 
  - Flexbox and Grid layouts
  - CSS Animations and keyframes
  - Gradients and transitions
  - Media queries for responsiveness
- **Vanilla JavaScript**: No frameworks, pure JS
  - **Scrollama.js**: Scroll-triggered events for background changes
  - **AOS.js**: On-scroll animations for elements
  - **Web Audio API**: Buzz sound effect generation

## How to Use

### Running the Project

1. Open `index.html` in any modern web browser
2. Scroll through the content to see:
   - Background panel changes
   - Animated elements
   - Interactive timer
   - Color shifts
   - Visual funnel

### Browser Compatibility

- Chrome/Chromium: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Edge: ✅ Full support
- IE 11: ❌ Not supported (uses ES6 features)

## Customization Guide

### Changing the Title and Content

Open `index.html` and modify:
- `<h1 class="title">` - Change the main title
- `<p class="byline">` - Change the subtitle
- Replace section content with your own text
- Update section headings in `<h2 class="section-title">`

### Customizing Colors

Edit `style.css`:
- Primary color: Search for `#e74c3c` (red) and replace
- Background gradient: Edit `.sticky-panel` background
- Text color: Change `color: #34495e` etc.
- Accent colors: Look for `#3498db`, `#27ae60`, `#9b59b6`

Example color palette to try:
```css
Primary: #3498db (Blue)
Success: #2ecc71 (Green)
Warning: #f39c12 (Orange)
Danger: #e74c3c (Red)
Secondary: #95a5a6 (Gray)
```

### Adding New Sections

1. **In HTML**: Add a new section with `data-section="name"`:
```html
<section class="section" data-section="newsection">
    <h2 class="section-title" data-aos="fade-up">New Section Title</h2>
    <p class="section-text" data-aos="fade-up">Content here...</p>
</section>
```

2. **In HTML**: Add a corresponding background item:
```html
<div class="background-item" id="bg-newsection">
    <div class="visual-placeholder">
        <!-- Your visual here -->
    </div>
</div>
```

3. **In CSS**: Style the background item if needed

### Modifying the Timer Demo

In `script.js`, find the `REJECT_THRESHOLD` variable:
```javascript
const REJECT_THRESHOLD = 3; // Change this to a different number of seconds
```

Change timer duration:
```javascript
let timeLeft = 30; // Change from 30 to your desired seconds
```

### Changing Background Visuals

Edit the background items in `index.html`. For example, to change the funnel:

```html
<div class="background-item" id="bg-funnel">
    <div class="visual-placeholder">
        <!-- Replace funnel-container with your own visual -->
        <div class="your-custom-visual"></div>
    </div>
</div>
```

Then add CSS styling in `style.css`.

### Adjusting Animation Timings

In `style.css`, look for `@keyframes`:
- `codeBlockPulse`: 3s duration
- `clockSpin`: 3s duration
- `circleDrop`: 2s duration
- `nodeFloat`: 3s duration

Change the duration values to make animations faster or slower:
```css
@keyframes example {
    /* Change 3s to your desired duration */
    animation: example 3s ease-in-out infinite;
}
```

### Modifying Scroll Offset

In `script.js`, find the Scrollama setup:
```javascript
scroller.setup({
    step: '[data-section]',
    offset: 0.5,  // Change this value (0 = top, 0.5 = middle, 1 = bottom)
    debug: false
});
```

### Enabling Debug Mode

In `script.js`, change:
```javascript
const DEBUG = false;  // Change to true
```

This will log scroll position and current section to the console.

## Performance Tips

1. **Reduce animations** for users who prefer reduced motion:
   - The code already checks for this and disables AOS if preferred
   
2. **Lazy load images** if you add background images:
   - Use CSS background-image with appropriate loading strategies

3. **Optimize font loading**:
   - Consider self-hosting fonts for faster loading

4. **Minimize external dependencies**:
   - Currently uses CDN for Scrollama and AOS
   - Could be bundled locally for offline use

## Accessibility

- ✅ Semantic HTML5 structure
- ✅ Proper heading hierarchy
- ✅ Color contrast meets WCAG standards
- ✅ Keyboard navigation support
- ✅ Respects prefers-reduced-motion setting
- ✅ Focus indicators on interactive elements

### To improve accessibility further:
- Add ARIA labels where needed
- Add alt text if you include images
- Test with screen readers
- Ensure color isn't the only indicator of meaning

## Browser DevTools Tips

### Debugging Sections
1. Open DevTools (F12)
2. Check Console for debug logs (if DEBUG = true)
3. Use Elements tab to inspect section data attributes
4. Check Network tab to ensure libraries load

### Performance Analysis
1. Use Lighthouse (in DevTools)
2. Check Performance tab for animation smoothness
3. Monitor layout shifts and repaints

## Common Issues & Solutions

### Background not changing
- Check browser console for JS errors
- Ensure `data-section` attributes match `id="bg-*"` naming
- Verify Scrollama library is loaded

### Animations stuttering
- This is often a browser performance issue
- Try running in Chrome instead of Firefox
- Disable other browser extensions
- Check the prefers-reduced-motion setting

### Sound not playing
- Web Audio API may be blocked by browser policies
- The code has try-catch to handle this
- Check browser console for audio-related errors

### Timer not starting
- Ensure buttons are clickable (check z-index)
- Check browser console for JS errors
- Verify script.js is properly loaded

## Learning Resources

- **Scrollama.js**: https://github.com/russellgoldenberg/scrollama
- **AOS (Animate On Scroll)**: https://michalsnik.github.io/aos/
- **Web Audio API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **CSS Animations**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations
- **Scrollytelling**: https://www.nngroup.com/articles/scrollytelling/

## Next Steps for Enhancement

1. **Add actual images** to background sections
2. **Implement data visualizations** for stats
3. **Add sound effects library** (e.g., Howler.js)
4. **Mobile optimization** for touch interactions
5. **Dark mode toggle**
6. **Share functionality** (social media)
7. **Analytics integration**
8. **Multilingual support**

## Credits

This project demonstrates best practices for:
- Scrollytelling techniques
- Interactive storytelling on the web
- Ethical AI discussions
- Clean code principles

Feel free to customize, extend, and learn from this code!

---

**Last Updated**: May 2026
**Status**: Ready for student customization and learning
