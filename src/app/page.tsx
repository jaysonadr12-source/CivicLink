import Link from 'next/link';
import { ArrowRight, CalendarDays, FileCheck2, Headset, Megaphone, ShieldCheck, Users } from 'lucide-react';

const services = [
  { title: 'Barangay Documents', description: 'Apply for certificates and track your document requests online.', href: '/services', icon: FileCheck2 },
  { title: 'Appointments & Queues', description: 'Plan your visit and reduce unnecessary waiting at the barangay hall.', href: '/portal', icon: CalendarDays },
  { title: 'Official Announcements', description: 'Stay informed about public advisories, programs, and community updates.', href: '/announcements', icon: Megaphone },
  { title: 'Emergency Hotlines', description: 'Find important local emergency and public-service contact information.', href: '/hotlines', icon: Headset },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="relative overflow-hidden bg-[#0B3D6E] text-white">
        <div className="absolute inset-0 opacity-15" aria-hidden="true">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[48px] border-white" />
          <div className="absolute -bottom-48 right-48 h-96 w-96 rounded-full border-[32px] border-[#2E9E4F]" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-50">
              <span className="h-2 w-2 rounded-full bg-[#70D68B]" /> DIGITAL BARANGAY SERVICES
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Your Barangay, <span className="text-[#8BE0A2]">Linked.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
              A simpler way to connect residents with barangay services. Access public information, request documents, and stay updated through one digital platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-lg bg-[#2E9E4F] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#258542]">Create Resident Account <ArrowRight size={17} /></Link>
              <Link href="/services" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Explore Services</Link>
            </div>
            <p className="mt-5 text-xs text-blue-200">Barangay identity and official contact details will be configured once the participating barangay is confirmed.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <FileCheck2 className="text-[#8BE0A2]" size={27} />
              <p className="mt-4 text-2xl font-bold">Online</p>
              <p className="mt-1 text-sm text-blue-100">Document requests</p>
            </div>
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <ShieldCheck className="text-[#8BE0A2]" size={27} />
              <p className="mt-4 text-2xl font-bold">Secure</p>
              <p className="mt-1 text-sm text-blue-100">Resident access</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <Users className="text-[#8BE0A2]" size={27} />
              <p className="mt-4 text-2xl font-bold">Connected</p>
              <p className="mt-1 text-sm text-blue-100">Community services</p>
            </div>
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <Megaphone className="text-[#8BE0A2]" size={27} />
              <p className="mt-4 text-2xl font-bold">Updated</p>
              <p className="mt-1 text-sm text-blue-100">Public information</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E9E4F]">CivicLink Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B3D6E]">Public services, made easier.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">Explore the services and information areas available through the CivicLink platform.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, href, icon: Icon }) => (
            <Link key={title} href={href} className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#2E9E4F]/50 hover:shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#EAF4EE] text-[#2E9E4F]"><Icon size={22} /></span>
              <h3 className="mt-4 font-bold text-[#0B3D6E]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2E9E4F]">Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
