/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Contact Us locations — Figma node 831:25841.
 *
 * Three location rows stacked vertically (US / Uzbekistan / Malaysia),
 * each row split into 3 columns:
 *   A. Number `01–03` (48px Inter Bold tertiary) + 235×164 location
 *      photo with `rounded-[16px]`.
 *   B. Magenta-bordered 64×64 pin badge + country name (24/32 Manrope
 *      ExtraBold white) + address (16/1.6 Inter Regular white).
 *   C. Phone row + email row, each with a 32×32 magenta-bordered
 *      circle holding the icon and a 16/1.6 Inter Regular white label.
 *
 * Rows separated by `border-b border-[#a0a7b8] pb-[32px]`. Section
 * outer is `bg-[#0f0f0f] py-[100px]` with the `gap-[100px]` rhythm
 * shared with the other dark sections.
 */

type Location = {
  number: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  imageSrc: string;
};

const locations: readonly Location[] = [
  {
    number: "01",
    country: "United States",
    address: "470 W Broad St, Columbus, OH 43215",
    phone: "+1 (315) 314-4337",
    email: "info@wellsgroup.io",
    imageSrc: "/images/contact/location-us.jpg",
  },
  {
    number: "02",
    country: "Uzbekistan",
    address: "Toshkent, Chilonzor, Cho'pon ota 4B",
    phone: "+998 99 079 6039",
    email: "info@wellsgroup.uz",
    imageSrc: "/images/contact/location-uzbekistan.jpg",
  },
  {
    number: "03",
    country: "Malaysia",
    address:
      "1, Jalan Naga Emas, Bandar Baru Sri Petaling, 57000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur",
    phone: "+60 10 422 5266",
    email: "info@wellsgroup.io",
    imageSrc: "/images/contact/location-malaysia.jpg",
  },
];

function LocationRow({ location }: { location: Location }) {
  return (
    <div className="flex gap-[32px] items-center pb-[32px] border-b border-[#a0a7b8] last:border-b-0 last:pb-0 w-full">
      {/* Col A — number + image */}
      <div className="flex gap-[24px] items-center w-[364px] shrink-0">
        <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8] w-[57px]">
          {location.number}
        </span>
        <div className="bg-[#100a08] h-[164px] rounded-[16px] shrink-0 w-[235px] overflow-hidden">
          <img
            alt=""
            aria-hidden="true"
            src={location.imageSrc}
            className="block size-full object-cover"
          />
        </div>
      </div>

      {/* Col B — pin badge + country + address */}
      <div className="flex gap-[24px] items-center flex-1 min-w-px">
        <div className="border-2 border-[#d735ff] flex items-center justify-center rounded-[64px] shrink-0 size-[64px]">
          <img
            alt=""
            aria-hidden="true"
            src={icons.contactLocationPin}
            className="block size-[32px]"
          />
        </div>
        <div className="flex flex-col gap-[4px] min-w-px">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            {location.country}
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
            {location.address}
          </p>
        </div>
      </div>

      {/* Col C — phone + email */}
      <div className="flex flex-col gap-[16px] items-start w-[345px] shrink-0">
        <div className="flex gap-[12px] items-center w-full">
          <div className="border border-[#d735ff] flex items-center justify-center rounded-[32px] shrink-0 size-[32px]">
            <img
              alt=""
              aria-hidden="true"
              src={icons.contactPhoneCircle}
              className="block size-[16px]"
            />
          </div>
          <a
            href={`tel:${location.phone.replace(/[^+\d]/g, "")}`}
            className="font-sans font-normal leading-[1.6] text-[16px] text-white hover:text-[#d735ff] transition-colors"
          >
            {location.phone}
          </a>
        </div>
        <div className="flex gap-[12px] items-center w-full">
          <div className="border border-[#d735ff] flex items-center justify-center rounded-[32px] shrink-0 size-[32px]">
            <img
              alt=""
              aria-hidden="true"
              src={icons.contactEmailCircle}
              className="block size-[16px]"
            />
          </div>
          <a
            href={`mailto:${location.email}`}
            className="font-sans font-normal leading-[1.6] text-[16px] text-white hover:text-[#d735ff] transition-colors"
          >
            {location.email}
          </a>
        </div>
      </div>
    </div>
  );
}

export function ContactUsLocations() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Our Locations
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[160px]">
            Our strategic hubs connect businesses with trusted local expertise
            and global opportunities. Each location reflects our commitment to
            accessibility, consistency, and measurable growth, ensuring that
            wherever you expand, WellsGroup is there to support your journey.
          </p>
        </div>
        <div className="flex flex-col gap-[32px] items-start w-full">
          {locations.map((location) => (
            <LocationRow key={location.number} location={location} />
          ))}
        </div>
      </div>
    </section>
  );
}
