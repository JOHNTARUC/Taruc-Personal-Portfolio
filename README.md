# 🕷️ John Alfonsus Taruc | Web-Slinger Portfolio

A stunning, fully responsive personal portfolio website with a **Spider-Man theme** featuring animated web backgrounds, smooth scrolling, and interactive elements.

![Portfolio Preview](preview.png)

## 🎨 Features

- **Spider-Man Theme** - Red, blue, and gold color scheme with web-inspired design
- **Animated Web Background** - Dynamic particle system that creates a web-like effect
- **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Scrolling** - Buttery smooth navigation between sections
- **Interactive Elements**:
  - Custom web cursor with trail effect
  - Hover animations on cards and buttons
  - Animated skill bars
  - Stats counter animation
  - Form submission with particle burst effect
- **Scroll Animations** - Sections fade in as you scroll
- **Modern Design** - Clean, professional look with comic book hero aesthetic

## 📁 Project Structure

```
personal portfolio/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Interactive JavaScript
└── README.md           # This file
```

## 🚀 Getting Started

### Installation

1. **Clone or download** this repository
2. **Open** the `index.html` file in your web browser
3. **That's it!** No build process or dependencies needed

### Adding Your Profile Image

1. Place your photo in the same folder as `index.html`
2. Rename it to `profile.jpg` (or update the `src` attribute in HTML line 122)
3. Recommended size: 400x400px (square) for best results

### Customization Guide

**Change your name:**
- Edit line 47 in `index.html`: `<span class="logo-name">YOUR NAME</span>`
- Edit line 85: `<h1 class="hero-title...">YOUR NAME</h1>`
- Edit line 152: `<div class="spider-signature">YOUR NAME</div>`

**Update contact info:**
- Lines 381-398 in `index.html`: Email, phone, location
- Update social media links at lines 399-403

**Modify skills:**
- Sections 160-234: Edit skill names and levels (0-100)
- Update colors in CSS lines 31-33 for skill bar gradients

**Customize projects:**
- Sections 240-361: Edit project titles, descriptions, and tech tags
- Change gradient backgrounds in CSS lines 457-474

**Color Scheme:**
```css
--spider-red: #E63946;      /* Primary red */
--spider-blue: #1D3557;     /* Dark blue */
--spider-gold: #FFD700;     /* Gold accent */
--web-black: #0A0E17;       /* Dark background */
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🎯 Sections

1. **Home** - Hero section with animated avatar, stats, and CTA button
2. **About Me** - Personal introduction with profile image and key features
3. **Skills** - Three categories showcasing technical abilities
4. **Projects** - Six project cards with hover effects
5. **Contact** - Contact form and contact information
6. **Footer** - Copyright and quick links

## ⚡ Performance

- Lightweight: Total size < 200KB
- No external dependencies (except Google Fonts & Font Awesome CDN)
- Optimized animations using `requestAnimationFrame`
- Throttled scroll events for smooth performance

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid, animations, gradients
- **JavaScript (ES6+)** - Interactive features and DOM manipulation
- **Font Awesome 6.4.0** - Icons (CDN)
- **Google Fonts** - Bebas Neue & Roboto (CDN)

## 📝 Customization Tips

**Change the theme color:**
1. Find all occurrences of `#E63946` in `styles.css`
2. Replace with your preferred color (hex code)

**Adjust animation speed:**
- In `script.js`, modify timing values in `setInterval` calls
- CSS animation durations are in `@keyframes` rules

**Add more sections:**
1. Copy an existing `<section>` block in `index.html`
2. Add corresponding styles in `styles.css`
3. Update navigation menu

## 🐛 Troubleshooting

**Profile image not showing:**
- Ensure `profile.jpg` exists in the same directory as `index.html`
- Check browser console for 404 errors
- Use absolute path if file is elsewhere: `src="C:/path/to/profile.jpg"`

**Animations not working:**
- Clear browser cache and reload
- Check JavaScript console for errors (F12)
- Ensure all files are in the same folder

**Mobile menu not opening:**
- Verify JavaScript is enabled
- Check for console errors
- Ensure `hamburger` ID exists in HTML

## 📄 License

This portfolio template is free to use for personal and commercial projects. Feel free to modify and distribute.

## 🙏 Credits

Designed and developed by **John Alfonsus Taruc**
Inspired by the friendly neighborhood Spider-Man 🕷️

---

**"With Great Power Comes Great Responsibility"**

Made with ❤️ and web-slinging code.
