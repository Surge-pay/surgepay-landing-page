# SurgePay

Send money to India. In seconds. No fees. Google rates. SurgePay is a fast, secure money transfer service that connects you to licensed partners for instant bank-to-bank transfers. Experience the simplicity of sending money globally with transparent rates and zero hidden fees.

## Technologies Used

- [Next.js](https://nextjs.org/) – React framework for building web applications
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) – Animation library for React
- [ESLint](https://eslint.org/) – Linting utility for JavaScript and TypeScript
- [TypeScript](https://www.typescriptlang.org/) – Typed superset of JavaScript
- [Mailchimp](https://mailchimp.com/) – Email marketing platform for newsletter subscriptions
- [Axios](https://axios-http.com/) – HTTP client for API requests
- [Sonner](https://sonner.emilkowal.ski/) – Toast notifications

## Getting Started

First, create a `.env.local` file in the root directory with the following Mailchimp environment variables:

```env
MAILCHIMP_API_KEY=your_mailchimp_api_key
MAILCHIMP_API_SERVER=your_mailchimp_api_server
MAILCHIMP_AUDIENCE_ID=your_mailchimp_audience_id
```

You can find these values in your Mailchimp account:

- **API Key**: Account → Extras → API keys
- **API Server**: The server prefix in your API key (e.g., `us1`, `us2`)
- **Audience ID**: Audience → More Options → Audience Settings → Audience ID

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [Next.js Documentation](https://nextjs.org/docs) – learn about Next.js features and API.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) – explore Tailwind CSS utilities.
- [shadcn/ui Documentation](https://ui.shadcn.com/) – learn about the re-usable components.
- [Framer Motion Documentation](https://www.framer.com/motion/) – animation library for React

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
