import Image from "next/image";
import { SardaunaMap } from "@/components/sardauna-map";

const WARDS = [
  "Gembu",
  "Kabri",
  "Kakara",
  "Magu",
  "Mayo-Ndaga",
  "Mbamnga",
  "Ndum-Yaji",
  "Nguroje",
  "Titong",
  "Warwar",
  "Yerimaru",
];

const PRODUCE = [
  { name: "Highland tea", note: "Estates around Kakara supply Nigeria's tea." },
  { name: "Coffee & avocado", note: "Cool-climate cash crops of the plateau." },
  { name: "Irish potatoes & maize", note: "Staple harvests from upland farms." },
  { name: "Cattle & dairy", note: "Vast montane grasslands for grazing." },
];

const PROJECTS = [
  { title: "Gembu township roads", status: "Ongoing", progress: 60, detail: "Surfacing and drainage in the plateau capital." },
  { title: "Rural water points", status: "Ongoing", progress: 40, detail: "Spring catchments and boreholes for upland villages." },
  { title: "Ward clinics equipment", status: "Planned", progress: 10, detail: "Cold-chain and maternity equipment for ward health posts." },
  { title: "Farm access tracks", status: "Planned", progress: 5, detail: "Opening tea and potato farm corridors to market." },
];

function Illu({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image src={src} alt={alt} width={width} height={height} unoptimized className={className} />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="bg-white text-gray-900 dark:bg-[#081112] dark:text-gray-100">
      {/* Floating pill nav */}
      <header className="fixed inset-x-0 top-4 z-999 px-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-gray-200 bg-white/85 py-2 pl-5 pr-2 shadow-lg backdrop-blur-sm dark:border-white/10 dark:bg-[#0e181a]/85">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">SD</span>
            <span className="text-sm font-bold">Sardauna LGA</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 md:flex dark:text-gray-300">
            <a href="#plateau" className="hover:text-teal-700 dark:hover:text-teal-400">Plateau</a>
            <a href="#life" className="hover:text-teal-700 dark:hover:text-teal-400">Life &amp; Economy</a>
            <a href="#wards" className="hover:text-teal-700 dark:hover:text-teal-400">Wards</a>
            <a href="#projects" className="hover:text-teal-700 dark:hover:text-teal-400">Projects</a>
          </nav>
          <a href="#contact" className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 focus:ring focus:ring-teal-300">
            Contact
          </a>
        </div>
      </header>

      {/* Hero — sky gradient, centered, wide map panel */}
      <section id="top" className="bg-gradient-to-b from-sky-100 via-teal-50 to-white pt-28 dark:from-[#0a181c] dark:via-[#0a1516] dark:to-[#081112]">
        <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-16 sm:pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Home of the Mambilla Plateau</Eyebrow>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Sardauna Local Government Area
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              Nigeria&apos;s highland — tea gardens, montane grasslands and the
              country&apos;s coolest climate, governed from Gembu across eleven
              wards on the roof of the nation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#life" className="rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 focus:ring focus:ring-teal-300">
                Discover Sardauna
              </a>
              <a href="#contact" className="rounded-full border border-teal-600 px-6 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:text-teal-400">
                Reach the council
              </a>
            </div>
          </div>

          {/* Map panel with stats footer */}
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#0e181a]">
            <div className="p-6 sm:p-8">
              <SardaunaMap />
            </div>
            <div className="grid grid-cols-2 divide-x divide-gray-100 border-t border-gray-100 sm:grid-cols-4 dark:divide-white/10 dark:border-white/10">
              {[
                ["11", "Wards"],
                ["Gembu", "Headquarters"],
                ["≈1,800 m", "Plateau altitude"],
                ["2,419 m", "Chappal Waddi peak"],
              ].map(([v, l]) => (
                <div key={l} className="px-4 py-5 text-center">
                  <p className="text-xl font-extrabold text-teal-700 dark:text-teal-400">{v}</p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Altitude band — dark in both themes */}
      <section id="plateau" className="bg-[#0b2023] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-16 sm:py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">The Roof of Nigeria</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Where Nigeria touches the sky
            </h2>
            <p className="mt-4 text-lg text-teal-50/80">
              The Mambilla Plateau rises sharply from the surrounding lowlands,
              carrying Sardauna&apos;s towns and farms to altitudes unmatched
              anywhere in the country — including Chappal Waddi, Nigeria&apos;s
              highest point.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                ["2,419 m", "Highest peak"],
                ["≈4,921 km²", "Land area"],
                ["Temperate", "Cool climate"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="text-2xl font-extrabold text-teal-300">{v}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-teal-50/60">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Illu
              src="/illustrations/hiking.svg"
              alt="Illustration of hikers on high ground"
              width={1045}
              height={792}
              className="h-auto w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Life & economy — bento tiles */}
      <section id="life" className="mx-auto max-w-6xl px-5 py-16 sm:px-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Life &amp; Economy</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tea, cattle and cool-weather harvests
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Large text tile */}
          <div className="rounded-2xl border border-gray-200 bg-teal-50/60 p-8 md:col-span-2 dark:border-white/10 dark:bg-[#0b1517]">
            <h3 className="text-xl font-bold">A highland way of life</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Sardauna is home to the Mambila people — among the plateau&apos;s
              oldest communities — alongside Fulani, Kaka and Panso neighbours.
              Its cool climate grows what nowhere else in Nigeria can: highland
              tea around Kakara, coffee, avocado and Irish potatoes, while vast
              grasslands support one of the country&apos;s largest cattle
              populations.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PRODUCE.map((p) => (
                <div key={p.name} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300">
                    <Check />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{p.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{p.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Illustration tile */}
          <div className="flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0e181a]">
            <Illu
              src="/illustrations/tea-garden.svg"
              alt="Illustration of tending garden plants"
              width={960}
              height={391}
              className="h-auto w-full"
            />
          </div>
          {/* Cabin tile */}
          <div className="flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0e181a]">
            <Illu
              src="/illustrations/cabin.svg"
              alt="Illustration of a highland homestead"
              width={960}
              height={422}
              className="h-auto w-full"
            />
          </div>
          {/* Tourism tile */}
          <div className="rounded-2xl border border-gray-200 bg-sky-50/70 p-8 md:col-span-2 dark:border-white/10 dark:bg-[#0a161c]">
            <h3 className="text-xl font-bold">A destination like no other</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Rolling green hills, waterfalls, tea estates and highland trails
              make Sardauna one of Nigeria&apos;s most remarkable landscapes.
              The council welcomes visitors, researchers and investors to the
              plateau — and works to keep its unique environment protected.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Tea estate tours", "Highland trails", "Waterfalls", "Cool-season getaways"].map((t) => (
                <span key={t} className="rounded-full border border-sky-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-sky-800 dark:border-sky-400/30 dark:bg-[#0e181a] dark:text-sky-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wards — checklist columns */}
      <section id="wards" className="border-y border-gray-100 bg-gray-50 dark:border-white/10 dark:bg-[#0a1416]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-16 sm:py-24 md:grid-cols-2 md:items-center">
          <div className="flex items-center justify-center">
            <Illu
              src="/illustrations/adventure.svg"
              alt="Illustration of an outdoor adventure scene"
              width={1099}
              height={743}
              className="h-auto w-full max-w-md"
            />
          </div>
          <div>
            <Eyebrow>Our Wards</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Eleven wards across the plateau
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              From Gembu to Warwar, every highland community has a seat at the
              council.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
              {WARDS.map((w) => (
                <li key={w} className="flex items-center gap-2.5 text-sm font-semibold text-gray-800 dark:text-gray-200">
                  <span className="flex size-5 flex-none items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300">
                    <Check />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects — progress bars */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Projects</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Building the highlands
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0e181a]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold">{p.title}</h3>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${p.status === "Ongoing" ? "bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300" : "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"}`}>
                  {p.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">{p.detail}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-teal-600 dark:bg-teal-400"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <p className="mt-1.5 text-right text-[11px] font-semibold text-gray-400 dark:text-gray-500">{p.progress}%</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact — minimal centered band */}
      <section id="contact" className="border-t border-gray-100 bg-teal-50/50 dark:border-white/10 dark:bg-[#0b1517]">
        <div className="mx-auto max-w-2xl px-5 py-16 text-center sm:px-16 sm:py-24">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Talk to the council at Gembu
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            LGA Secretariat, Gembu, Sardauna, Taraba State
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="tel:+2348000000000" className="rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 focus:ring focus:ring-teal-300">
              +234 (0) 800 000 0000
            </a>
            <a href="mailto:info@sardauna.tr.gov.ng" className="rounded-full border border-teal-600 px-6 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:text-teal-400">
              info@sardauna.tr.gov.ng
            </a>
          </div>
        </div>
      </section>

      {/* Footer — light */}
      <footer className="border-t border-gray-200 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-16 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-teal-600 font-bold text-white">SD</span>
            <div>
              <p className="font-bold">Sardauna LGA</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Mambilla Plateau · Taraba State, Nigeria</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Sardauna Local Government Area. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
