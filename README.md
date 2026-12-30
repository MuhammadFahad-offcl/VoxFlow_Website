# VoxFlow

**You finish the job. We answer the next customer.**

This is the website of VoxFlow AI Solutions, based in Lahore, Pakistan. VoxFlow builds AI assistants that answer calls and messages, book the visit and pass the tricky ones to a person.

Website: [voxflow.agency](https://voxflow.agency)

![VoxFlow website landing page](docs/screenshots/landing.jpg)

## What is on the website

- **Examples.** A voice demo and written sample conversations, labeled as samples.
- **The main offer.** Reply, book and hand off: how an assistant handles a customer from first call to your team.
- **A real result.** A WhatsApp booking assistant for a private clinic.
- **Process, pricing and questions.** How a project runs, what it costs and what buyers ask first.
- **A free call.** A form to request a 20-minute call.

VoxFlow is available to teams in North America, the UK, the EU, the Gulf and Pakistan.

## Files

- `ai-*.html` and `whatsapp-booking-assistant.html` are the landing pages for search. Add new pages to `sitemap.xml` and the footers.
- `index.html`, `404.html` and the landing pages use `assets/css/site.css` and `assets/js/site.js`.
- `privacy.html` uses `assets/css/styles.css` and `assets/js/main.js`.
- `api/lead.js` receives the call request form and forwards it to the webhook in `LEAD_WEBHOOK_URL`.
- The security policy in `vercel.json` blocks inline styles, inline scripts and outside fonts, so keep these in their own files.
- Raise the `?v=` number in the page head when a CSS or JS file changes.
- A push to `main` deploys the website through Vercel.

## Contact

- Email: [help@voxflow.agency](mailto:help@voxflow.agency)
- WhatsApp: [+92 304 4782376](https://wa.me/923044782376)
- LinkedIn: [Muhammad Fahad](https://www.linkedin.com/in/muhammadfahad-offcl/)

VoxFlow is run by Muhammad Fahad, founder and lead automation architect.
