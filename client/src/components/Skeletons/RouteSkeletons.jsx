import Loader from "../Global/Loader";

// Placeholder screens shown while a route's code chunk downloads. Each one copies the
// outer layout of its page (offsets, widths, columns) so the real page drops in without a jump.
// They ship in the main bundle, so they stay plain markup with no data or icons.

const times = (count) => Array.from({ length: count }, (_, i) => i);

// Spread on every skeleton root so screen readers hear one "Loading page" instead of empty boxes
const busy = { role: "status", "aria-busy": true, "aria-label": "Loading page" };

export const HomeSkeleton = () => (
  <section
    {...busy}
    className="relative mt-[52px] flex h-[calc(100svh-52px)] min-h-[560px] max-h-[880px] w-full items-end bg-ink-950 md:mt-16 md:h-[calc(100svh-64px)] md:min-h-[600px] md:items-center"
  >
    <div className="mx-auto w-full max-w-6xl px-6 pb-14 pt-10 md:px-10 md:py-16">
      <div className="flex max-w-xl flex-col items-start">
        <div className="skeleton h-6 w-56 rounded-full" />
        <div className="skeleton mt-5 h-12 w-72 rounded-lg sm:h-14 sm:w-96 lg:h-20 lg:w-[34rem]" />
        <div className="mt-5 w-full max-w-md space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
        </div>
        <div className="skeleton mt-8 h-12 w-40 rounded-lg sm:h-14 sm:w-44" />
        <div className="mt-8 flex flex-wrap gap-2">
          {times(4).map((i) => (
            <div key={i} className="skeleton h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ProductCardSkeleton = () => (
  <div className="w-full max-w-[200px] overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900">
    <div className="skeleton aspect-[3/4] rounded-none" />
    <div className="space-y-2 p-2">
      <div className="skeleton h-3.5 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/3 rounded" />
      <div className="flex items-center justify-between pt-0.5">
        <div className="skeleton h-6 w-14 rounded-md" />
        <div className="skeleton h-7 w-7 rounded-md" />
      </div>
    </div>
  </div>
);

const CategoryNavSkeleton = () => (
  <div className="flex w-fit gap-1.5 rounded-2xl border border-white/10 bg-black/70 p-1.5">
    {times(4).map((i) => (
      <div key={i} className="skeleton h-11 w-11 rounded-xl" />
    ))}
  </div>
);

export const ShopSkeleton = () => (
  <div
    {...busy}
    className="mt-[52px] flex min-h-[calc(100dvh-52px)] md:mt-[64px] md:min-h-[calc(100dvh-64px)] lg:h-[calc(100vh-64px)] lg:overflow-hidden"
  >
    {/* The filter bar is a closed drawer below lg, so only large screens reserve its column */}
    <aside className="hidden h-full w-[280px] shrink-0 space-y-6 rounded-r-sm border border-white/10 bg-zinc-950 p-6 lg:block">
      <div className="flex justify-center pt-4">
        <CategoryNavSkeleton />
      </div>
      <div className="skeleton h-10 w-full rounded-lg" />
      {times(2).map((group) => (
        <div key={group} className="space-y-3">
          <div className="skeleton h-4 w-28 rounded" />
          <div className="grid grid-cols-2 gap-3">
            {times(6).map((i) => (
              <div key={i} className="skeleton h-4 w-full rounded" />
            ))}
          </div>
        </div>
      ))}
      <div className="space-y-3">
        <div className="skeleton h-4 w-20 rounded" />
        <div className="skeleton h-2 w-full rounded-full" />
      </div>
      <div className="skeleton h-10 w-full rounded-lg" />
    </aside>

    <div className="flex w-full min-w-0 flex-1 flex-col items-center px-2 lg:px-4">
      <div className="mb-4 lg:hidden">
        <CategoryNavSkeleton />
      </div>
      <div className="grid w-full grid-cols-2 gap-2 p-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {times(12).map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
      <div className="mt-auto flex gap-2 py-3">
        {times(5).map((i) => (
          <div key={i} className="skeleton h-9 w-9 rounded-lg" />
        ))}
      </div>
    </div>
  </div>
);

export const ProductSkeleton = () => (
  <div {...busy} className="min-h-screen bg-ink-950">
    <div className="mx-auto mt-16 flex justify-center px-4 pb-24 pt-28">
      <div className="mb-16 grid w-full max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-ink-900 p-4">
          <div className="skeleton mx-auto aspect-square max-w-md rounded-lg" />
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="skeleton h-10 w-3/4 rounded-lg" />
            <div className="flex gap-2">
              {times(3).map((i) => (
                <div key={i} className="skeleton h-8 w-20 rounded-md" />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
          </div>
          <div className="space-y-4">
            <div className="skeleton h-4 w-16 rounded" />
            <div className="flex gap-3">
              {times(4).map((i) => (
                <div key={i} className="skeleton h-11 w-16 rounded-lg" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="skeleton h-12 w-12 rounded-lg" />
              <div className="skeleton h-6 w-10 rounded" />
              <div className="skeleton h-12 w-12 rounded-lg" />
            </div>
            <div className="skeleton h-12 w-24 rounded-lg" />
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-8">
            <div className="skeleton h-12 w-32 rounded-lg" />
            <div className="skeleton h-14 w-40 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const CartSkeleton = () => (
  <div {...busy} className="container mx-auto mt-16 max-w-7xl p-2 sm:p-4 md:p-8">
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900 lg:flex-row">
      <div className="w-full space-y-4 p-4 sm:p-6 md:p-8 lg:w-[65%]">
        <div className="skeleton h-7 w-40 rounded-lg" />
        <div className="flex justify-between border-b border-white/10 pb-4">
          <div className="skeleton h-5 w-24 rounded" />
          <div className="skeleton h-5 w-28 rounded" />
        </div>
        {times(3).map((i) => (
          <div key={i} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:gap-6">
            <div className="skeleton mx-auto h-24 w-24 shrink-0 rounded-lg sm:mx-0 sm:h-28 sm:w-28" />
            <div className="flex-grow space-y-3">
              <div className="flex justify-between gap-4">
                <div className="skeleton h-6 w-1/2 rounded" />
                <div className="skeleton h-6 w-16 rounded" />
              </div>
              <div className="skeleton h-4 w-1/3 rounded" />
              <div className="skeleton h-9 w-32 rounded-lg" />
            </div>
          </div>
        ))}
      </div>

      <div className="w-full space-y-4 border-t border-white/10 bg-white/[0.03] p-4 sm:p-6 md:p-8 lg:w-[35%] lg:border-l lg:border-t-0">
        <div className="skeleton h-6 w-36 rounded-lg" />
        {times(2).map((i) => (
          <div key={i} className="flex justify-between">
            <div className="skeleton h-4 w-20 rounded" />
            <div className="skeleton h-4 w-16 rounded" />
          </div>
        ))}
        <div className="flex justify-between border-t border-white/10 pt-4">
          <div className="skeleton h-5 w-16 rounded" />
          <div className="skeleton h-5 w-20 rounded" />
        </div>
        <div className="space-y-3 border-t border-white/10 pt-6">
          <div className="skeleton h-10 w-full rounded-lg" />
          <div className="grid grid-cols-2 gap-2">
            <div className="skeleton h-10 rounded-lg" />
            <div className="skeleton h-10 rounded-lg" />
          </div>
          <div className="skeleton h-12 w-full rounded-lg" />
        </div>
      </div>
    </div>
  </div>
);

export const HistorySkeleton = () => (
  <div {...busy} className="mt-20 min-h-screen bg-ink-950 py-6">
    <div className="mx-auto max-w-7xl px-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-black/30 p-4">
        <div className="skeleton h-8 w-52 rounded-lg" />
        <div className="flex items-center gap-2">
          <div className="skeleton h-5 w-20 rounded" />
          <div className="skeleton h-9 w-9 rounded-lg" />
          <div className="skeleton h-9 w-9 rounded-lg" />
        </div>
      </div>
      <div className="grid gap-4">
        {times(3).map((order) => (
          <div key={order} className="overflow-hidden rounded-lg border border-white/10 bg-black/30">
            <div className="grid grid-cols-2 gap-3 bg-black/20 p-3 md:grid-cols-4">
              {times(4).map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="skeleton h-3 w-14 rounded" />
                  <div className="skeleton h-4 w-24 rounded" />
                </div>
              ))}
            </div>
            {times(2).map((i) => (
              <div key={i} className="flex items-center gap-3 border-t border-white/5 p-3">
                <div className="skeleton h-16 w-16 shrink-0 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-1/3 rounded" />
                  <div className="skeleton h-3 w-1/4 rounded" />
                </div>
                <div className="skeleton h-5 w-14 rounded" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Login and signup share AuthLayout, so they share one skeleton
export const AuthSkeleton = () => (
  <div {...busy} className="flex min-h-screen items-center justify-center px-4 pb-12 pt-24 md:pt-28">
    <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-ink-950 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="hidden flex-col border-r border-white/10 bg-ink-900 p-10 lg:flex">
        <div className="flex items-center gap-3">
          <div className="skeleton h-10 w-10 rounded-full" />
          <div className="skeleton h-5 w-28 rounded" />
        </div>
        <div className="skeleton mt-14 h-9 w-4/5 rounded-lg" />
        <div className="mt-3 space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-2/3 rounded" />
        </div>
      </aside>
      <section className="p-6 sm:p-10">
        <div className="skeleton h-8 w-48 rounded-lg" />
        <div className="skeleton mt-3 h-4 w-64 max-w-full rounded" />
        <div className="mt-8 space-y-5">
          {times(2).map((i) => (
            <div key={i} className="space-y-2">
              <div className="skeleton h-4 w-20 rounded" />
              <div className="skeleton h-11 w-full rounded-lg" />
            </div>
          ))}
          <div className="skeleton h-11 w-full rounded-lg" />
          <div className="skeleton h-11 w-full rounded-lg" />
        </div>
        <div className="skeleton mx-auto mt-6 h-4 w-48 rounded" />
      </section>
    </div>
  </div>
);

export const SuccessSkeleton = () => (
  <div {...busy} className="flex min-h-screen items-center justify-center bg-ink-950">
    <div className="mx-4 flex w-full max-w-md flex-col items-center rounded-2xl border border-white/10 bg-ink-900 p-8 sm:p-12">
      <div className="skeleton mb-6 h-16 w-16 rounded-full" />
      <div className="skeleton mb-3 h-9 w-56 rounded-lg" />
      <div className="skeleton mb-6 h-4 w-64 max-w-full rounded" />
      <div className="flex gap-4">
        <div className="skeleton h-9 w-28 rounded-lg" />
        <div className="skeleton h-9 w-28 rounded-lg" />
      </div>
    </div>
  </div>
);

// The Google callback page is itself only a redirect spinner, so its fallback is the same spinner
export const GoogleAuthSkeleton = () => (
  <div className="flex h-screen w-full items-center justify-center">
    <Loader size="xl" />
  </div>
);

// One dashboard tab: header with actions, then the data table. Also used while switching tabs
export const DashboardTabSkeleton = () => (
  <div {...busy} className="space-y-5 p-4 sm:p-6">
    <div className="flex flex-wrap items-end justify-between gap-3 max-[1120px]:pl-14">
      <div className="space-y-2">
        <div className="skeleton h-8 w-36 rounded-lg" />
        <div className="skeleton h-4 w-48 rounded" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-9 w-24 rounded-lg" />
        <div className="skeleton h-9 w-32 rounded-lg" />
      </div>
    </div>
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900/60">
      <div className="flex gap-6 border-b border-white/[0.08] px-4 py-3">
        {times(4).map((i) => (
          <div key={i} className="skeleton h-3 w-20 rounded" />
        ))}
      </div>
      <div className="divide-y divide-white/[0.06]">
        {times(7).map((i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-4">
            <div className="skeleton h-11 w-11 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/3 rounded" />
              <div className="skeleton h-3 w-1/5 rounded" />
            </div>
            <div className="skeleton hidden h-4 w-20 rounded sm:block" />
            <div className="skeleton h-8 w-16 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const DashboardSkeleton = () => (
  <div className="relative mt-[52px] flex min-h-[calc(100vh-52px)] bg-black md:mt-16 md:min-h-[calc(100vh-4rem)]">
    {/* Same breakpoint as useDashboardDrawer: the sidebar only takes a column above 1120px */}
    <aside className="hidden w-[280px] shrink-0 border-r border-white/10 bg-zinc-950 min-[1121px]:block">
      <div className="space-y-5 p-6">
        <div className="skeleton mx-auto h-6 w-32 rounded" />
        <div className="skeleton mx-auto h-10 w-44 rounded-lg" />
        <div className="h-px w-full bg-white/10" />
        {times(4).map((i) => (
          <div key={i} className="space-y-2 pt-2">
            <div className="skeleton mx-auto h-3 w-24 rounded" />
            <div className="skeleton h-10 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </aside>
    <div className="min-w-0 flex-1">
      <DashboardTabSkeleton />
    </div>
  </div>
);
