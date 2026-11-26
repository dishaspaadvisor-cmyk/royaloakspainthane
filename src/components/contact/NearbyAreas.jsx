import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const NEARBY_AREAS = [
  {
    name: 'Manpada',
    slug: 'manpada-thane',
    note: 'Immediate neighbourhood beside R Mall',
  },
  {
    name: 'Dhokali',
    slug: 'dhokali-thane',
    note: 'Direct Pride Park commercial corridor',
  },
  {
    name: 'Majiwada',
    slug: 'majiwada-thane',
    note: 'Short drive via Eastern Express / GB Road',
  },
  {
    name: 'Kapurbawdi',
    slug: 'kapurbawdi-thane',
    note: 'Quick junction access north along GB Road',
  },
  {
    name: 'Ghodbunder Road',
    slug: 'ghodbunder-road-thane',
    note: 'Directly accessible along service lane',
  },
  {
    name: 'Thane West',
    slug: 'thane-west',
    note: 'Central residential & office catchment',
  },
];

export function NearbyAreas() {
  return (
    <section className="border-t border-[#17120E]/10 bg-[#FAF8F4] py-14 dark:border-[#F7F3EC]/10 dark:bg-[#1E1813] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
            Surrounding Thane Catchments
          </p>
          <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
            Nearby Areas Served From Pride Park
          </h2>
          <p className="text-sm leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
            While our physical spa operates exclusively at Pride Park Commercial Complex in Dhokali–Manpada, guests regularly travel from these nearby Thane corridors:
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEARBY_AREAS.map((area) => (
            <Link
              key={area.slug}
              to={`/locations/${area.slug}`}
              className="group flex items-center justify-between border border-[#17120E]/12 bg-[#F7F3EC] p-5 transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/12 dark:bg-[#17120E]"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#17120E] group-hover:text-[#B58B46] dark:text-[#F7F3EC]">
                  {area.name}
                </h3>
                <p className="mt-1 text-xs text-[#17120E]/70 dark:text-[#F7F3EC]/70">
                  {area.note}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
