# Quick Start Guide

Get your scrollytelling blog running in 60 seconds!

## Step 1: Open the Project

1. Locate the `blog` folder
2. Right-click on `index.html`
3. Select "Open with" → Your preferred browser (Chrome, Firefox, Safari, Edge)

**That's it!** Your blog is now running.

## Step 2: Experience the Website

Scroll through and notice:

- ✅ **Background Changes**: The background panel updates as you scroll
- ✅ **Animations**: Elements fade in and zoom as you scroll
- ✅ **Timer Demo**: Find the "Hiring Simulation" and click "Start Simulation"
  - Try to reject within 3 seconds - watch it shake!
  - You'll hear a buzz sound (if your browser allows audio)
- ✅ **Color Shift**: When scrolling to the "Bias" section, notice the red background
- ✅ **Funnel Animation**: See circles flowing down into a box
- ✅ **Professional Layout**: Centered content with plenty of white space

## Step 3: First Customization

Let's change the title:

1. Right-click on `index.html` → "Open with" → "Code Editor" (Notepad, VS Code, etc.)
2. Find line with: `<h1 class="title">The Digital Mirror</h1>`
3. Change it to: `<h1 class="title">Your Title Here</h1>`
4. **Save** the file (Ctrl+S)
5. Go back to your browser and **refresh** (F5 or Ctrl+R)
6. Your new title appears!

## Step 4: Try More Customizations

### Change the Author Name
Find: `<p class="author">By a Curious Developer | May 2026</p>`
Change to: `<p class="author">By Your Name | Your Date</p>`

### Change the Subtitle
Find: `<p class="byline">Exploring Bias in Artificial Intelligence...</p>`
Change to your subtitle

### Change Button Text
Find in the timer section:
```html
<button class="btn btn-reject" id="rejectBtn">REJECT</button>
<button class="btn btn-accept" id="acceptBtn">ACCEPT</button>
```

### Change Section Content
Find any `<p class="section-text">` and replace the text

Save → Refresh → Done!

## Step 5: Explore the Code

### Understand the Structure

**index.html** - The content
- Header with title
- Multiple sections with `data-section` attributes
- Background items with corresponding `id="bg-*"`

**style.css** - The styling
- Colors, fonts, spacing
- Animations and keyframes
- Responsive design

**script.js** - The interactivity
- Scroll detection (Scrollama)
- Animations on scroll (AOS)
- Timer functionality
- Sound effects

### View in Browser DevTools

1. Open browser DevTools: **F12** or **Right-click → Inspect**
2. Go to **Elements/Inspector** tab
3. Hover over elements to see HTML structure
4. Check **Console** tab for any errors
5. Use **Network** tab to see what files loaded

## Step 6: Make Your First Big Change

### Add a New Section

**In `index.html`**, find the footer and add before it:

```html
<!-- New Section -->
<section class="section" data-section="mynewsection">
    <h2 class="section-title" data-aos="fade-up">My New Section</h2>
    <p class="section-text" data-aos="fade-up">
        This is my new content! I can write anything here.
    </p>
</section>
```

**Also in `index.html`**, in the `.background-container`, add:

```html
<div class="background-item" id="bg-mynewsection">
    <div class="visual-placeholder">
        <div style="font-size: 100px;">💡</div>
    </div>
</div>
```

Save → Refresh → Scroll to your new section and watch the background change!

## Testing the Interactive Features

### Test the Timer
1. Scroll to "The Moment of Complicity" section
2. Click **Start Simulation**
3. Try to click **REJECT** within 3 seconds
4. Watch it shake and hear the buzz!

### Test Color Shift
1. Scroll to "The Color of Bias" section
2. Notice the background becomes light red
3. Continue scrolling and it returns to white

### Test Animations
1. Look at any section
2. Scroll up and down
3. Elements should fade in/out with smooth animations

## Troubleshooting

### It doesn't look right
- **Fix**: Hard refresh the browser with `Ctrl+Shift+R` (clears cache)
- Check that you saved all files

### Sections not changing background
- **Fix**: Make sure `data-section` name matches `id="bg-*"`
- Example: `data-section="hello"` should have `id="bg-hello"`

### Timer doesn't work
- **Fix**: Check browser console (F12 → Console) for errors
- Make sure you clicked the "Start Simulation" button
- Try a different browser

### No sound effect
- **Fix**: This is normal! Some browsers block audio by default
- The code handles this gracefully
- To enable: Browser → Settings → Sound → Allow

### Mobile looks weird
- **Fix**: This is expected on very small screens
- The design is responsive but optimized for desktop
- Use DevTools to test: F12 → Toggle device toolbar

## Want to Change Colors?

### Edit style.css

Find the colors in the file:
- `#e74c3c` = Red (primary)
- `#3498db` = Blue (buttons)
- `#27ae60` = Green (accept)
- `#ffffff` = White (background)

Replace all `#e74c3c` with your favorite color:

Online color picker: https://htmlcolorcodes.com/

Popular colors to try:
- Purple: `#9b59b6`
- Orange: `#e67e22`
- Teal: `#1abc9c`
- Navy: `#2c3e50`

## Next: Read the Full Guides

Once comfortable, explore:
- **README.md** - Full feature documentation
- **CUSTOMIZATION.md** - Advanced customizations
- Comments in the code - Developers left hints!

## Project File Checklist

Make sure you have these files in your `blog` folder:

- ✅ `index.html` (Main content)
- ✅ `style.css` (Styling)
- ✅ `script.js` (Interactivity)
- ✅ `README.md` (Documentation)
- ✅ `CUSTOMIZATION.md` (Customization guide)
- ✅ `QUICKSTART.md` (This file)

## Tips for Success

### Keep It Simple First
- Change one thing at a time
- Save and refresh after each change
- This helps you see exactly what changed

### Use Browser DevTools
- Press F12 to open DevTools
- Use Inspector to see HTML structure
- Check Console for error messages
- Use Debugger to step through code

### Test in Multiple Browsers
- Chrome, Firefox, Safari all work
- Check how it looks on mobile
- Different browsers may render slightly differently

### Backup Your Work
- Keep a copy of original files
- Use version control (Git) if available
- Save frequently!

### Learn as You Go
- Read the comments in the code
- Try to understand each section
- Modify small things first

## Common Questions

**Q: Can I use this commercially?**
A: Yes! Customize it and use it for your project.

**Q: Can I add more sections?**
A: Yes! Follow the pattern in "Add a New Section" above.

**Q: Can I remove the timer?**
A: Yes! Just delete the entire timer section from HTML.

**Q: Can I change fonts?**
A: Yes! See CUSTOMIZATION.md for font instructions.

**Q: Is it mobile-friendly?**
A: Yes! But optimized for desktop. Check responsive design in DevTools.

**Q: Can I add images?**
A: Yes! Use standard HTML `<img>` tags or CSS backgrounds.

**Q: Where do I deploy it?**
A: GitHub Pages, Netlify, Vercel, or any web host. Just upload the files!

## Getting Stuck?

1. **Check the browser console** (F12 → Console)
   - Look for red error messages
   - Copy the error into Google search

2. **Verify file names**
   - Make sure file names are exactly right
   - `index.html`, `style.css`, `script.js`

3. **Check file paths**
   - All files should be in the same `blog` folder
   - No subfolders needed

4. **Refresh the browser**
   - Hard refresh: `Ctrl+Shift+R`
   - Close tab and reopen

5. **Check the code comments**
   - Look for `//` in JavaScript
   - Look for `/* */` in CSS
   - Developers left helpful hints!

## Success Criteria

You've succeeded when:
- ✅ Website opens in browser
- ✅ You can scroll and see animations
- ✅ Timer works and shakes
- ✅ Background changes sections
- ✅ You've customized at least one thing

## Ready to Learn More?

Next steps:
1. Read **README.md** for feature details
2. Check **CUSTOMIZATION.md** for advanced changes
3. Try adding new sections
4. Experiment with colors and animations
5. Deploy it online when ready!

---

**You've got this!** 🚀

Questions? Check the README.md or review the code comments.

Happy scrollytelling!
