import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  OFFICIAL_CAREER_SOCIALS,
  OPEN_ROLES,
  type ActiveRoleDepartment,
  type CareerRole,
  type RoleDepartment,
} from '../../data/careersData';
import { EditorialRecruitmentBrief } from './EditorialRecruitmentBrief';

export interface CareerOpportunitiesProps {
  roles?: readonly CareerRole[];
}

const DEPARTMENT_ORDER: readonly ActiveRoleDepartment[] = ['Engineering', 'Design', 'Marketing'];

export const CareerOpportunities: React.FC<CareerOpportunitiesProps> = ({
  roles = OPEN_ROLES,
}) => {
  const [selectedDept, setSelectedDept] = useState<RoleDepartment>('All');

  const activeRoles = useMemo(
    () => roles.filter((role) => role.status === 'active'),
    [roles]
  );

  const hasUnconfirmedOnly = useMemo(
    () => activeRoles.length === 0 && roles.some((role) => role.status === 'unconfirmed'),
    [activeRoles.length, roles]
  );

  const activeDepartments = useMemo(() => {
    const present = new Set(activeRoles.map((role) => role.department));
    return DEPARTMENT_ORDER.filter((dept) => present.has(dept));
  }, [activeRoles]);

  // Reset stale filter if the previously selected department no longer has active roles.
  useEffect(() => {
    if (selectedDept !== 'All' && !activeDepartments.includes(selectedDept)) {
      setSelectedDept('All');
    }
  }, [activeDepartments, selectedDept]);

  const showDepartmentFilters = activeRoles.length > 1 && activeDepartments.length > 1;

  const visibleRoles = useMemo(() => {
    if (!showDepartmentFilters || selectedDept === 'All') {
      return activeRoles;
    }
    return activeRoles.filter((role) => role.department === selectedDept);
  }, [activeRoles, selectedDept, showDepartmentFilters]);

  // ZERO ACTIVE VACANCIES (or only closed/unconfirmed roles)
  if (activeRoles.length === 0) {
    return (
      <div className="mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-[#DED4C4] max-w-2xl">
        <h2
          className="font-bold tracking-[-0.025em] leading-[1.1] text-[#292524] text-[clamp(1.75rem,3.4vw,3rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {hasUnconfirmedOnly ? 'Recruitment updates.' : 'Stay connected.'}
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#57534E]">
          {hasUnconfirmedOnly
            ? 'Follow Bwise on social media for confirmed career and internship announcements.'
            : 'There are no open positions at the moment. Follow Bwise for future career opportunities.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
          {OFFICIAL_CAREER_SOCIALS.map((soc) => (
            <a
              key={`zero-${soc.name}`}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${soc.name} (opens in a new tab)`}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-base sm:text-lg font-semibold text-[#292524] underline decoration-[#DED4C4] underline-offset-4 transition-colors duration-200 hover:text-[#B45309] hover:decoration-[#B45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
            >
              <span>{soc.name}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="w-4 h-4 text-[#57534E] transition-all duration-200 group-hover:text-[#B45309] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-[#DED4C4]">
      {/* Conditional Minimal Text-Based Filters (Only when >1 active role spans >1 department) */}
      {showDepartmentFilters && (
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2" role="group" aria-label="Filter opportunities by department">
            {(['All', ...activeDepartments] as RoleDepartment[]).map((dept) => {
              const isSelected = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDept(dept)}
                  className={`inline-flex min-h-[44px] items-center text-base font-semibold transition-colors duration-200 border-b-2 pb-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB] rounded-[2px] ${
                    isSelected
                      ? 'text-[#B45309] border-[#B45309]'
                      : 'text-[#57534E] border-transparent hover:text-[#292524]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-sm font-medium text-[#57534E]">
            Showing {visibleRoles.length} {visibleRoles.length === 1 ? 'opportunity' : 'opportunities'}
          </p>
        </div>
      )}

      {/* Single or Multiple Open Editorial Recruitment Briefs */}
      <div className="space-y-14 sm:space-y-16">
        {visibleRoles.map((role, index) => (
          <EditorialRecruitmentBrief key={role.id} role={role} isFirst={index === 0} />
        ))}
      </div>
    </div>
  );
};
