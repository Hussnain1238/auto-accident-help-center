import { EnvelopeIcon, LocationArrowIcon, PhoneIcon } from "./Icon";
import { site } from "@/lib/site-config";

/**
 * Three-line "Contact Us" detail block used on the contact page. Each row
 * has a yellow circular icon to the left, label on top, value below.
 */
export default function ContactInfoCard() {
  const items: Array<{
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    label: string;
    value: React.ReactNode;
  }> = [
    {
      icon: LocationArrowIcon,
      label: "Address",
      value: site.address,
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      value: <a href={site.phoneHref} className="hover:text-primary">{site.phoneDisplay}</a>,
    },
    {
      icon: EnvelopeIcon,
      label: "Email",
      value: <a href={site.emailHref} className="hover:text-primary">{site.email}</a>,
    },
  ];

  return (
    <div>
      <h2 className="font-bold text-text" style={{ fontSize: "clamp(24px, 2.8vw, 30px)" }}>
        Contact Us
      </h2>
      <ul className="mt-8 space-y-5">
        {items.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
              <Icon className="h-5 w-5 fill-white" />
            </span>
            <div>
              <h5 className="text-[15px] font-semibold text-text">{label}</h5>
              <p className="mt-1 text-[14px] text-text/80">{value}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
