RISENYOU WEBSITE — COLOURFUL HOMEPAGE UPDATE
===========================================

Static website for risenyou.co.in, suitable for static hosting such as S3 + CloudFront.

WHAT'S INCLUDED
---------------
- index.html
- assets/css/style.css
- assets/js/main.js
- assets/images/logo.png (original RisenYou logo retained)
- assets/images/brochures/ (all four original brochure images retained)

DESIGN IMPROVEMENTS
-------------------
- Brighter, more playful animated homepage scene using lightweight CSS/SVG.
- Slower hero carousel with hover/focus pause and reduced-motion support.
- Gentle scroll reveals and floating decorative elements.
- New website creation support section, alongside the teaching offerings.
- Responsive navigation and layouts for mobile, tablet, and desktop.
- Existing course, speech therapy, special kids, contact, WhatsApp and brochure sections retained.

CONTACT DETAILS
---------------
The site currently uses:
+91 73563 46771
WhatsApp: 917356346771
Email: hello@risenyou.co.in

If these details change, update all matching links and text in index.html.

AWS HOSTING
-----------
Recommended: Browser -> CloudFront -> private S3 bucket using Origin Access Control (OAC).
Set CloudFront Default Root Object to index.html.
Upload the CONTENTS of this package so index.html is at the bucket root.

For risenyou.co.in:
- Request an ACM certificate covering risenyou.co.in and www.risenyou.co.in in us-east-1.
- Attach the certificate to CloudFront.
- Point DNS records to CloudFront.

DEPLOYMENT NOTE
---------------
This ZIP intentionally excludes the .git directory. Extract it and copy the updated website files into your existing repository, review the diff, then commit and push as usual. Keep the assets/images/logo.png and assets/images/brochures/ files in place.
