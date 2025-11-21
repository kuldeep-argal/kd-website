# KD Die Cast Car - Design Guidelines

## Design Approach
**Automotive-Inspired E-commerce** - Drawing inspiration from premium automotive brands and collector sites, with bold, high-energy aesthetics that appeal to enthusiast collectors.

## Core Design Elements

### Typography
- **Headings**: Bold, modern sans-serif (Montserrat Bold/Black via Google Fonts) for impactful automotive feel
- **Body**: Clean, readable sans-serif (Inter or Open Sans) 
- **Hierarchy**: 
  - Hero headline: text-5xl to text-7xl, font-black
  - Section headings: text-3xl to text-4xl, font-bold
  - Product names: text-xl, font-semibold
  - Body text: text-base to text-lg

### Color Palette
- **Primary Red**: Vibrant automotive red (#DC2626 or #EF4444) for CTAs, accents, hover states
- **Deep Black**: Rich black (#0A0A0A or #1F1F1F) for backgrounds, navigation, text
- **Metallic Silver**: Light gray/silver (#D4D4D8, #E5E7EB) for secondary elements, borders, cards
- **White/Off-white**: Clean contrast (#FFFFFF, #F9FAFB)

### Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Sections: py-16 to py-24 (mobile: py-12)
- Component padding: p-6 to p-8
- Grid gaps: gap-6 to gap-8

## Page Structure

### Navigation Bar
- Sticky position with backdrop blur on scroll
- Black/dark background with red accent on active links
- Logo on left, menu items centered or right-aligned
- Smooth scroll behavior to sections
- Hamburger menu for mobile

### Hero Section (Homepage)
- **Full viewport height** (min-h-screen) with dynamic background
- Large hero image of Hot Wheels/die-cast cars collection in action or display
- Centered content with bold tagline: "Fuel Your Passion for Die-Cast Collectibles"
- Prominent red "Shop Now" CTA button with blur background overlay
- Subtle gradient overlay (black to transparent) for text readability

### About Us Section
- Two-column layout (desktop): Text left, supporting image/graphic right
- Background: Light silver/gray for contrast
- Content: Brand story emphasizing passion, expertise, and trust in Hot Wheels and premium die-cast models
- Clean typography with red accent highlights

### Gallery Section
- **Masonry or responsive grid layout**: 3-4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- High-quality placeholder images of die-cast cars
- Hover effects: Subtle zoom/scale with overlay showing car name
- Black background to make cars pop
- Lightbox-ready structure for full-size viewing

### Shop Section
- Product card grid: 3-4 columns (desktop), 2 (tablet), 1 (mobile)
- Each card includes:
  - Car image (square aspect ratio)
  - Product name (bold)
  - Price (red, prominent)
  - "Add to Cart" button (red background, white text)
- Card styling: White/silver background with subtle shadow, hover lift effect
- Clean borders with metallic silver accents

### Contact Section
- Two-column split: Form left, contact info/social right
- Form fields: Name, Email, Message (textarea)
- Red submit button
- Social media icons in metallic silver, hover to red
- Black or dark background for dramatic effect

### Footer
- Three-column layout: Quick links | Contact info | Social/copyright
- Black background with silver/gray text
- Red hover states on links
- Clean, organized hierarchy

## Component Library

### Buttons
- **Primary CTA**: Red background (#DC2626), white text, rounded-lg, px-8 py-4, font-bold
- **Secondary**: Silver border, transparent background, hover: red fill
- **On Images**: Backdrop blur (backdrop-blur-md), semi-transparent white/black background

### Cards (Products)
- White/light silver background
- Rounded corners (rounded-lg)
- Shadow on hover (shadow-lg)
- Border: subtle silver (#E5E7EB)

### Forms
- Input fields: Border silver, focus: red outline, rounded-md
- Consistent padding (px-4 py-3)

## Images

### Hero Image
Large, high-impact photograph showcasing a collection of Hot Wheels or die-cast cars - could be an overhead shot of an organized collection, cars on a racing track display, or dynamic automotive photography. Image should have depth and visual interest.

### Gallery Images
12-20 high-quality photos of individual die-cast cars from various angles, showcasing detail and paint quality. Mix of close-ups and full car shots on clean backgrounds.

### About/Shop Images
Supporting images of premium die-cast models, collector displays, or brand-related automotive photography to reinforce the enthusiast positioning.

## Mobile Optimization
- Stack all multi-column layouts to single column
- Reduce heading sizes proportionally
- Maintain touch-friendly button sizes (min 44px height)
- Gallery: 1-2 columns maximum
- Simplified navigation with hamburger menu

## Performance Notes
- Lazy load gallery and shop images
- Optimize hero image for fast LCP
- Use CDN for fonts (Google Fonts)
- Minimize animations - use sparingly for polish, not distraction