import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaService } from '../../data/servicesTypes';
import { SpaImage } from '../ui/SpaImage';

export function ServiceCard({ service }: { service: SpaService }) {
  return (
    <article className="group flex flex-col border border-[#17120E]/12 bg-[#FAF8F4] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
      <Link to={`/services/${service.slug}`} className="block overflow-hidden">
        <SpaImage
          src={service.image}
          alt={service.imageAlt}
          aspectClass="aspect-[4/3]"
          className="group-hover:scale-[1.02] transition-transform duration-500"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
            <span>{service.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {String(service.catalogNumber).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-display text-2xl font-semibold leading-snug text-[#17120E] dark:text-[#F7F3EC]">
            <Link
              to={`/services/${service.slug}`}
              className="transition-colors hover:text-[#B58B46] focus-visible:outline-2 focus-visible:outline-[#B58B46]"
            >
              {service.name}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#17120E]/10 pt-4 text-xs dark:border-[#F7F3EC]/10">
          <span className="text-[#17120E]/65 dark:text-[#F7F3EC]/65">
            {service.availabilityLabel}
          </span>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#B58B46] whitespace-nowrap shrink-0 transition-colors hover:text-[#17120E] dark:hover:text-[#F7F3EC]"
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
