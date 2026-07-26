import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbPath {
  label: string;
  url?: string;
}

interface BreadcrumbsProps {
  paths: BreadcrumbPath[];
}

export function Breadcrumbs({ paths }: BreadcrumbsProps) {
  return (
    <div className="flex items-center space-x-1.5 text-[13px] font-medium text-gray-500 select-none">
      {paths.map((path, idx) => {
        const isLast = idx === paths.length - 1;
        return (
          <React.Fragment key={idx}>
            {path.url && !isLast ? (
              <Link
                to={path.url}
                className="hover:text-gray-900 transition-colors"
              >
                {path.label}
              </Link>
            ) : (
              <span className={isLast ? 'text-gray-900 font-semibold' : 'text-gray-500'}>
                {path.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0 stroke-[2]" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default Breadcrumbs;
