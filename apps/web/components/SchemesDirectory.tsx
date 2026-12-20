'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_METADATA,
  CitizenCategory,
  CitizenCategorySchema,
  DepartmentLevel,
  DepartmentLevelSchema,
} from '@gov-portal/shared';
import { useAccessibility } from '@/components/AccessibilityProvider';
import { PortalIcon } from '@/components/PortalIcon';
import { filterSchemes, MOCK_SCHEMES } from '@/lib/mock-schemes';

const CATEGORY_LABELS: Record<CitizenCategory, string> = {
  student: 'Students',
  farmer: 'Farmers',
  senior: 'Senior Citizens',
  employee: 'Government Employees',
};

export function SchemesDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { preferences } = useAccessibility();

  const urlQuery = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category');
  const parsedCategory = CitizenCategorySchema.safeParse(rawCategory);
  const urlCategory: CitizenCategory | 'all' = parsedCategory.success ? parsedCategory.data : 'all';

  const rawLevel = searchParams.get('level');
  const parsedLevel = DepartmentLevelSchema.safeParse(rawLevel);
  const urlLevel: DepartmentLevel | 'all' = parsedLevel.success ? parsedLevel.data : 'all';

  const [queryInput, setQueryInput] = useState(urlQuery);

  useEffect(() => {
    setQueryInput(urlQuery);
  }, [urlQuery]);

  const updateUrlParams = (
    nextQuery: string,
    nextCategory: CitizenCategory | 'all',
    nextLevel: DepartmentLevel | 'all',
  ) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextCategory !== 'all') params.set('category', nextCategory);
    if (nextLevel !== 'all') params.set('level', nextLevel);
    const qs = params.toString();
    router.replace(qs ? `/schemes?${qs}` : '/schemes');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateUrlParams(queryInput, urlCategory, urlLevel);
  };

  const results = useMemo(
    () =>
      filterSchemes(MOCK_SCHEMES, {
        query: queryInput,
        category: urlCategory,
        level: urlLevel,
      }),
    [queryInput, urlCategory, urlLevel],
  );

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-portal-muted flex items-center gap-2">
        <Link href="/" className="text-portal-primary hover:underline font-semibold">
          Portal Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-portal-text font-semibold">Schemes Directory</span>
      </nav>

      <section className="bg-portal-surface border border-portal-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-portal-accent text-portal-heading border border-portal-border flex items-center justify-center shrink-0">
              <PortalIcon name="schemes" className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-portal-accent text-portal-heading border border-portal-border mb-2">
                Public Schemes Catalogue • Sample Data
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-portal-heading">
                Schemes Directory
              </h1>
              <p className="text-sm sm:text-base text-portal-muted mt-1">
                Search and filter central, state, and district schemes across all citizen categories.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-portal-surface-alt text-portal-text border border-portal-border hover:border-portal-primary transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        {preferences.captions ? (
          <p className="mb-4 text-sm font-semibold text-portal-primary">
            [Type keywords or pick a category button below to filter available schemes]
          </p>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="schemes-directory-search" className="sr-only">
              Search schemes by keyword, benefit, or department
            </label>
            <input
              id="schemes-directory-search"
              type="search"
              value={queryInput}
              onChange={(e) => {
                const value = e.target.value;
                setQueryInput(value);
                updateUrlParams(value, urlCategory, urlLevel);
              }}
              placeholder="Search scholarships, crop insurance, pension, medical..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-portal-surface text-portal-text border border-portal-border text-sm placeholder:text-portal-muted"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-portal-primary text-portal-primary-fg hover:bg-portal-primary-hover font-semibold text-sm transition-colors"
            >
              Search
            </button>
            {(queryInput || urlCategory !== 'all' || urlLevel !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQueryInput('');
                  router.replace('/schemes');
                }}
                className="px-4 py-2.5 rounded-xl bg-portal-surface-alt text-portal-text border border-portal-border hover:border-portal-primary font-semibold text-sm"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by citizen category">
              <button
                type="button"
                onClick={() => updateUrlParams(queryInput, 'all', urlLevel)}
                aria-pressed={urlCategory === 'all'}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  urlCategory === 'all'
                    ? 'bg-portal-primary text-portal-primary-fg border-portal-primary'
                    : 'bg-portal-surface-alt text-portal-text border-portal-border hover:border-portal-primary'
                }`}
              >
                All Categories
              </button>
              {CATEGORY_METADATA.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateUrlParams(queryInput, cat.id, urlLevel)}
                  aria-pressed={urlCategory === cat.id}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    urlCategory === cat.id
                      ? 'bg-portal-primary text-portal-primary-fg border-portal-primary'
                      : 'bg-portal-surface-alt text-portal-text border-portal-border hover:border-portal-primary'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="level-filter" className="text-xs font-semibold text-portal-muted">
                Level:
              </label>
              <select
                id="level-filter"
                value={urlLevel}
                onChange={(e) => {
                  const val = e.target.value as DepartmentLevel | 'all';
                  updateUrlParams(queryInput, urlCategory, val);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-portal-surface text-portal-text border border-portal-border"
              >
                <option value="all">All Levels</option>
                <option value="central">Central</option>
                <option value="state">State</option>
                <option value="district">District</option>
              </select>
            </div>
          </div>
        </form>
      </section>

      <div aria-live="polite" className="flex items-center justify-between text-sm text-portal-muted px-1">
        <span>
          Showing <strong className="text-portal-heading">{results.length}</strong>{' '}
          {results.length === 1 ? 'scheme' : 'schemes'}
          {queryInput.trim() ? (
            <>
              {' '}
              matching <strong className="text-portal-heading">&ldquo;{queryInput.trim()}&rdquo;</strong>
            </>
          ) : null}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="bg-portal-surface border border-portal-border rounded-2xl p-8 text-center">
          <h2 className="text-lg font-bold text-portal-heading mb-2">No matching schemes found</h2>
          <p className="text-sm text-portal-muted mb-4">
            Try searching with broader terms such as &ldquo;scholarship&rdquo;, &ldquo;pension&rdquo;,
            &ldquo;crop&rdquo;, or &ldquo;medical&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQueryInput('');
              router.replace('/schemes');
            }}
            className="px-5 py-2.5 rounded-xl bg-portal-primary text-portal-primary-fg font-semibold text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {results.map((scheme) => (
            <article
              key={scheme.id}
              className="bg-portal-surface border border-portal-border rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-portal-accent text-portal-heading border border-portal-border">
                    <PortalIcon name={scheme.category} className="w-3.5 h-3.5" />
                    {CATEGORY_LABELS[scheme.category]}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase bg-portal-surface-alt text-portal-muted border border-portal-border">
                    {scheme.level}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-portal-heading mb-1">{scheme.title}</h2>
                <p className="text-xs font-medium text-portal-muted mb-3">{scheme.department}</p>
                <p className="text-sm text-portal-text leading-relaxed mb-4">{scheme.description}</p>

                <div className="mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-portal-heading mb-2">
                    Key Benefits
                  </h3>
                  <ul className="space-y-1">
                    {scheme.benefits.map((benefit) => (
                      <li key={benefit} className="text-xs text-portal-text flex items-start gap-2">
                        <span aria-hidden="true" className="text-portal-primary font-bold">
                          ✓
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-portal-border pt-4 space-y-3">
                <div className="text-xs space-y-1">
                  <p>
                    <span className="font-semibold text-portal-muted">Eligibility:</span>{' '}
                    <span className="text-portal-text">{scheme.eligibility}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-portal-muted">Deadline:</span>{' '}
                    <span className="text-portal-heading font-semibold">{scheme.deadline}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/dashboard/${scheme.category}`}
                    className="flex-1 text-center px-3.5 py-2 rounded-xl bg-portal-primary text-portal-primary-fg hover:bg-portal-primary-hover font-semibold text-xs transition-colors"
                  >
                    View in {CATEGORY_LABELS[scheme.category]} Hub
                  </Link>
                  <Link
                    href="/login"
                    className="px-3.5 py-2 rounded-xl bg-portal-surface-alt text-portal-text border border-portal-border hover:border-portal-primary font-semibold text-xs transition-colors"
                  >
                    Sign In to Apply
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
