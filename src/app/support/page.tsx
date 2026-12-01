import Link from "next/link";
import { Call, Clock, Facebook, Heart, Instagram, Location, Share, Sms } from "iconsax-reactjs";
import SupportContactForm from "../../components/SupportContactForm/SupportContactForm";

const contactDetails = [
  { title: "Phone", detail: "Mon-Fri from 8am to 6pm", value: "+1 (800) 123-4567", Icon: Call },
  { title: "Email", detail: "We'll respond within 24 hours", value: "support@freshcart.com", Icon: Sms },
  { title: "Office", detail: "123 Commerce Street\nNew York, NY 10001\nUnited States", Icon: Location },
  { title: "Business Hours", detail: "Monday - Friday: 8am - 6pm\nSaturday: 9am - 4pm\nSunday: Closed", Icon: Clock },
];

const socialLinks = [
  { label: "Facebook", Icon: Facebook },
  { label: "Twitter", Icon: Share },
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Heart },
];

export default function SupportPage() {
  return (
    <>
      <header className="bg-linear-to-r from-green-600 to-green-400 text-white">
        <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/80">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-white">Contact Us</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/20" aria-hidden="true"><Call size={28} variant="Bold" /></span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact Us</h1>
              <p className="mt-1 text-white/90">We&apos;d love to hear from you. Get in touch with our team.</p>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-slate-50 px-5 py-10 sm:px-8 sm:py-12">
        <div className="mx-auto grid w-full max-w-7xl gap-7 lg:grid-cols-[minmax(280px,0.48fr)_minmax(0,1fr)]">
          <aside className="space-y-4" aria-label="Contact information">
            {contactDetails.map(({ title, detail, value, Icon }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600" aria-hidden="true"><Icon size={22} variant="Bold" /></span>
                <div>
                  <h2 className="font-semibold text-slate-900">{title}</h2>
                  <p className="mt-1 whitespace-pre-line text-sm leading-5 text-slate-500">{detail}</p>
                  {value && <p className="mt-2 text-sm font-medium text-green-600">{value}</p>}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-slate-900">Follow Us</h2>
              <div className="mt-4 flex gap-3" aria-label="Social media">
                {socialLinks.map(({ label, Icon }) => (
                  <a key={label} href="#" aria-label={label} className="grid size-9 place-items-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-green-100 hover:text-green-600 focus-visible:outline-2 focus-visible:outline-green-600">
                    <Icon size={18} variant="Bold" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-5">
            <SupportContactForm />
            <div className="flex gap-4 rounded-2xl border border-green-100 bg-green-50 p-5 sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-green-600 shadow-sm" aria-hidden="true"><Share size={22} variant="Bold" /></span>
              <div>
                <h2 className="font-semibold text-slate-900">Looking for quick answers?</h2>
                <p className="mt-1 text-sm text-slate-600">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
                <Link href="/support" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700">Visit Help Center <Share size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
