# Testing Guide - CNA Limited React App

## Quick Start Testing

### Step 1: Navigate to the project directory
```bash
cd react-app
```

### Step 2: Install dependencies (if not already installed)
```bash
npm install
```

### Step 3: Start the development server
```bash
npm run dev
```

The application will start at: **http://localhost:5173**

Open this URL in your browser to see the website.

---

## Testing Checklist

### ✅ Basic Functionality Tests

1. **Page Loads Successfully**
   - [ ] Website loads without errors
   - [ ] No console errors in browser DevTools
   - [ ] All images load correctly

2. **Header/Navigation**
   - [ ] Logo displays correctly
   - [ ] Navigation menu items are visible
   - [ ] Hover over "About Us" shows dropdown menu
   - [ ] Hover over "Diversified Portfolio" shows dropdown menu
   - [ ] Search icon is visible
   - [ ] Mobile menu toggle works (on mobile/resize to <1000px)

3. **Banner Slider (Section 1)**
   - [ ] Banner images display correctly
   - [ ] Slider auto-plays (changes every 6.3 seconds)
   - [ ] Pagination dots are visible at bottom
   - [ ] Can click pagination dots to navigate
   - [ ] Mobile shows different images (resize to <640px)

4. **News Section**
   - [ ] News items display correctly
   - [ ] News dates are visible
   - [ ] News content is readable
   - [ ] Hover effect works (on desktop)
   - [ ] Mobile news slider works (on mobile)

5. **Portfolio Section (Section 2)**
   - [ ] Portfolio navigation tabs are visible
   - [ ] Clicking tabs changes content
   - [ ] Background images change with tab selection
   - [ ] Portfolio images display correctly
   - [ ] Navigation arrows work for image sliders
   - [ ] Mobile portfolio slider scrolls horizontally

6. **Corporate Culture Section (Section 3)**
   - [ ] Section displays correctly
   - [ ] Image and text are visible
   - [ ] Content is readable

7. **Social Responsibility Section (Section 4)**
   - [ ] Four boxes display correctly
   - [ ] Images load properly
   - [ ] Titles are visible
   - [ ] Hover effects work

8. **Contact & Footer Section (Section 5)**
   - [ ] Careers card displays
   - [ ] Contact card displays
   - [ ] Contact information is correct
   - [ ] Footer links are visible
   - [ ] Footer content displays correctly

### ✅ Fullpage Scrolling Tests

1. **Scroll Navigation**
   - [ ] Scroll down moves to next section
   - [ ] Scroll up moves to previous section
   - [ ] All 5 sections are accessible
   - [ ] Smooth scrolling animation works

2. **Section Transitions**
   - [ ] Header changes style after section 1 (adds "lite" class)
   - [ ] Each section loads correctly
   - [ ] No layout shifts during transitions

### ✅ Responsive Design Tests

1. **Desktop (>1000px)**
   - [ ] Full navigation menu visible
   - [ ] All sections display correctly
   - [ ] Hover effects work

2. **Tablet (640px - 1000px)**
   - [ ] Layout adapts correctly
   - [ ] Navigation may show mobile menu
   - [ ] Content remains readable

3. **Mobile (<640px)**
   - [ ] Mobile menu works
   - [ ] Mobile images display
   - [ ] Touch scrolling works
   - [ ] Mobile sliders function correctly

### ✅ Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

---

## Advanced Testing

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

This serves the production build locally for testing.

### Check for TypeScript Errors
```bash
npm run build
```

This will show any TypeScript compilation errors.

### Lint Code
```bash
npm run lint
```

This checks for code quality issues.

---

## Common Issues & Solutions

### Issue: Port 5173 already in use
**Solution:** Vite will automatically try the next available port, or you can specify:
```bash
npm run dev -- --port 3000
```

### Issue: Images not loading
**Solution:** 
- Check that images are in `public/images/` folder
- Verify image paths start with `/images/` (not `./images/`)

### Issue: CSS not applying
**Solution:**
- Check browser console for CSS import errors
- Verify all CSS files are in `src/styles/` folder
- Clear browser cache and reload

### Issue: Fullpage scrolling not working
**Solution:**
- Check browser console for errors
- Verify `@fullpage/react-fullpage` is installed
- Check that CSS is imported: `@fullpage/react-fullpage/dist/fullpage.min.css`

### Issue: Swiper sliders not working
**Solution:**
- Verify `swiper` package is installed
- Check that Swiper CSS is imported
- Check browser console for Swiper errors

---

## Testing Commands Summary

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for linting errors
npm run lint

# Run TypeScript check
npx tsc --noEmit
```

---

## Performance Testing

1. **Page Load Speed**
   - Open DevTools → Network tab
   - Check load time
   - Verify images are optimized

2. **Runtime Performance**
   - Open DevTools → Performance tab
   - Record page interactions
   - Check for frame drops

3. **Lighthouse Audit**
   - Open DevTools → Lighthouse tab
   - Run audit for Performance, Accessibility, Best Practices, SEO

---

## Manual Testing Scenarios

### Scenario 1: First-time Visitor
1. Load page
2. See banner slider
3. Scroll through all sections
4. Click navigation items
5. Verify smooth experience

### Scenario 2: Mobile User
1. Resize browser to mobile width (<640px)
2. Test mobile menu
3. Test touch scrolling
4. Verify mobile images load
5. Test mobile sliders

### Scenario 3: Navigation User
1. Hover over "About Us" → see dropdown
2. Hover over "Diversified Portfolio" → see dropdown
3. Click on portfolio items
4. Verify navigation works

### Scenario 4: Portfolio Explorer
1. Navigate to Portfolio section
2. Click each portfolio tab
3. Verify content changes
4. Test image sliders
5. Verify background images change

---

## Automated Testing (Future Enhancement)

Consider adding:
- Jest for unit tests
- React Testing Library for component tests
- Cypress or Playwright for E2E tests

---

## Need Help?

If you encounter issues:
1. Check browser console for errors
2. Verify all dependencies are installed
3. Check that all files are in correct locations
4. Review the error messages carefully
