🚀 High-Performance Web Template
Welcome to your new website. This site has been developed with a focus on loading speed, SEO optimization, and 100% clean code (Vanilla HTML/CSS/JS), free from heavy external dependencies.

🎨 Color Customization (CSS)
To change the visual identity of the site, you don't need to dig through thousands of lines of code. Everything is centralized in the style.css file (or your main stylesheet) within the :root selector.

Instructions:

Open the css/style.css file.

Locate the :root block at the top of the document.

Edit the hexadecimal values to match your brand:

CSS
:root {
  /* Brand Colors */
  --primary-color: #3b82f6;    /* Main brand color (buttons, links) */
  --secondary-color: #1e293b;  /* Dark background / accent color */
  
  /* Typography */
  --text-main: #ffffff;        /* Main body text */
  --text-muted: #94a3b8;       /* Secondary/muted text color */

  /* Backgrounds */
  --bg-body: #0f172a;          /* General page background */
}
🔗 Updating Links (HTML)
Navigation links and social media icons are located within the index.html file.

How to edit them:

Search for the <a> tags and their href attributes.

Replace the value between the quotes with your specific URL:

Navigation Menu: Located inside the <nav> tag near the top of the file.

Social Media: Usually found within the <footer> section at the bottom of the document.

HTML
<a href="https://your-link-here.com" target="_blank">Instagram</a>
🛠️ Technical Features
Zero Frameworks: No Bootstrap, no jQuery. Built with native code for maximum execution speed.

Mobile First: Fully responsive design optimized for all screen sizes.

Optimized Assets: Inline SVGs and efficient image handling for low latency.

📈 Maintenance Tips
Images: Use .webp or .avif formats to maintain 100/100 performance scores.

Icons: Inline SVGs are recommended to avoid unnecessary HTTP requests.

Developed with a focus on performance and best coding practices. ⚡


FORM:
Go to Formspree.io and create a free account.
Create a new project/form on their website, and they will give you a code/ID (something similar to moqqaell).
Open the index.html file of your landing page.
Look for this line in the contact section (around line 89): <form id="contact-form" class="minimal-form" action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
Replace YOUR_FORMSPREE_ID with the code they gave you.