import './globals.css';

export const metadata = {
  title: 'FounderIQ – AI Startup Idea Validator',
  description:
    'Turn your startup ideas into validated opportunities with AI-powered market research, competitor analysis, and feasibility metrics.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-gray-950 text-gray-100">{children}</body>
    </html>
  );
}
