# N is for Nature Play!

A custom website and emerging digital learning platform for Jena Ponti, a landscape designer specializing in sensory-rich outdoor spaces for children.

The project began as a rebuild of a bloated WordPress website. The goal was to preserve the gorgeous, playful brand while replacing the aging infrastructure with a faster, more maintainable Next.js platform that supports educational content, digital products, and future online courses.

## Project status

The website has been rebuilt, the blog is in place, and the Stripe ebook purchase and download flows have been successfully tested locally. Production checkout and download verification are the remaining launch steps for ebook sales.

### Completed development

- Custom responsive website built with Next.js.
- Educational blog and SEO-focused content infrastructure.
- Stripe Checkout integration for individual digital products.
- Shared checkout API, purchase-success page, and payment verification logic.
- Dynamic product identification using Stripe Checkout Session line items.
- Server-side payment verification before releasing digital downloads.
- Private PDF storage and a shared download endpoint.
- Automatic ebook downloads following verified payment, with a manual download fallback.
- Product-specific titles and filenames determined dynamically from the verified purchase.
- Local testing of both ebook purchase and download flows.

### Current digital products

- Nature Play for the 8 Senses
- Sensory Space Makeover Self-Assessment Tool

### Remaining development

- Switch Stripe from test to live credentials and price IDs.
- Verify both checkout and download flows in production.
- Automated post-purchase email delivery or secure access links, independent of the checkout redirect.
- Determine the course delivery strategy with the client: integrate an external learning management system (LMS/LCMS), or build a gated course experience.
- Implement user management only if required by the chosen course delivery strategy.

## Technology

- Next.js App Router
- React
- JavaScript
- CSS Modules
- Stripe Checkout and server-side Stripe SDK
- Vercel deployment

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stripe configuration

Configure the following server-side environment variables in `.env.local` for development or in the hosting environment for production:

```env
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PRICE_SENSORY_SPACE=your_sensory_space_price_id
STRIPE_PRICE_SEVEN_SENSES=your_nature_play_price_id
```

The existing `STRIPE_PRICE_SEVEN_SENSES` variable is retained for compatibility with the checkout integration, although the updated ebook is titled Nature Play for the 8 Senses.

Use matching test-mode keys and prices locally, and matching live-mode keys and prices in production. Never commit actual secret keys or local environment files.

## Digital product fulfillment

Each ebook uses the same purchase and fulfillment architecture:

1. The customer selects an ebook and starts a Stripe Checkout session.
2. Stripe processes payment and redirects the customer to the purchase-success page with the Checkout Session ID.
3. The server retrieves the session, verifies the payment status, and identifies the purchased product using its Stripe price ID.
4. The purchase-success page displays the product's title dynamically.
5. The download endpoint independently verifies payment before serving the corresponding private PDF.
6. The customer receives an automatic download, with a manual download link available on the success page.

The download system is intended for single-product ebook purchases. It does not currently implement a multi-product cart or automated email fulfillment.

### Fulfillment file structure

```text
src/app/
├── api/
│   └── checkout/
│       └── route.js
└── purchase-success/
    ├── page.js
    ├── verify.js
    ├── products.js
    ├── DownloadButton.js
    ├── purchase.module.css
    └── download/
        └── route.js

private/
├── Nature_Play_for_the_8_Senses_Web.pdf
└── Sensory_Space_Makeover_SelfAssessmentTool.pdf
```

Paid PDFs must remain outside the public directory. The server selects the file from its product configuration rather than trusting a filename supplied by the customer.

## Production deployment

The project is configured around deployment on Vercel. Before launching live ebook sales:

- Configure the live Stripe secret key and live price IDs.
- Verify that checkout success and cancellation URLs point to the production website.
- Ensure the private PDFs are accessible to the deployed download route without exposing them publicly.
- Confirm that production PDF delivery supports the file sizes involved; use private object storage with authorized download links if hosting response limits require it.
- Test both products end-to-end, including successful payment, the correct download, and rejected invalid or unpaid sessions.
- Remove temporary development logs and test scripts if no longer needed.

## Future direction

The long-term goal is to develop N is for Nature Play into a dedicated educational platform for parents, educators, and professionals interested in child-centered, sensory-rich outdoor environments.

The next phase will focus on expanding digital educational products, improving purchase fulfillment, developing the course delivery system, and continuing to grow organic visibility through educational content.

## Resources

- [Next.js documentation](https://nextjs.org/docs)
- [Stripe Checkout documentation](https://docs.stripe.com/payments/checkout)
- [Stripe fulfillment documentation](https://docs.stripe.com/checkout/fulfillment)
- [Vercel documentation](https://vercel.com/docs)
