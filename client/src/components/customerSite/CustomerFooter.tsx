import type { CustomerSiteConfig } from "@shared/customerSiteConfig";

interface Props {
  config: CustomerSiteConfig;
}

export default function CustomerFooter({ config }: Props) {
  return (
    <footer className="border-t border-gray-200 bg-white py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3 text-gray-600">
          <span className="font-semibold text-gray-900">{config.businessName}</span>
          <span className="text-gray-300">·</span>
          <span>{config.vertical}</span>
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <a href={`tel:${config.contact.phone}`} className="hover:text-gray-900">
            {config.contact.phone}
          </a>
          <a href={`mailto:${config.contact.email}`} className="hover:text-gray-900">
            {config.contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
