import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'CivicLink — Your Barangay, Linked.',
  description:
    'Digital Barangay Management and Public Service Platform for online document applications, appointments, queues, and QR verification.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#0B3D6E] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#0B3D6E] text-sm font-extrabold text-white">
                CL
              </span>
              <span className="leading-tight">
                <span className="block font-bold text-[#0B3D6E]">CivicLink</span>
                <span className="block text-[11px] font-medium text-slate-500">
                  Your Barangay, Linked.
                </span>
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1 text-sm font-semibold">
              <Link href="/services" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Services
              </Link>
              <Link href="/announcements" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Announcements
              </Link>
              <Link href="/verify" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                QR Verify
              </Link>
              <Link href="/hotlines" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Hotlines
              </Link>
              <Link
                href="/portal"
                className="ml-1 rounded-lg bg-[#0B3D6E] px-3.5 py-2 text-white hover:bg-[#082d52]"
              >
                Resident Portal
              </Link>
              <Link
                href="/admin"
                className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-100"
              >
                Admin
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-slate-200 bg-white py-6 text-sm text-slate-600">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 sm:flex-row sm:px-6">
            <p>
              <strong className="text-[#0B3D6E]">CivicLink</strong> — Digital Barangay Management &amp; Public Service Platform
            </p>
            <p className="text-xs text-slate-500">
              Configurable fees &amp; requirements pending authorized barangay confirmation.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
