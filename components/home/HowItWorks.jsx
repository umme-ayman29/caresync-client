import { CalendarClock, CreditCard, Search, Video } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Find a Doctor",
    text: "Search by specialty, city or fee and compare verified profiles.",
  },
  {
    icon: CalendarClock,
    title: "Pick a Slot",
    text: "Choose an available time for an in-person or online visit.",
  },
  {
    icon: CreditCard,
    title: "Instant Payment",
    text: "Pay securely online and get your booking confirmed right away.",
  },
  {
    icon: Video,
    title: "Get Consultation",
    text: "Meet your doctor, receive a digital prescription and follow-up notes.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900">How CareSync Works</h2>
          <p className="mt-2 text-slate-600">Quality care in four simple steps.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-center"
            >
              <span className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
                {index + 1}
              </span>
              <span className="mx-auto mt-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <Icon size={26} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}