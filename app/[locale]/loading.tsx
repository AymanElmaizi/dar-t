export default function LocaleLoading() {
  return (
    <div className="container-soft py-10 md:py-16">
      <div className="h-4 w-28 animate-pulse bg-[color:var(--surface-muted)] moroccan-corners-sm" />
      <div className="mt-4 h-16 w-3/4 max-w-xl animate-pulse bg-[color:var(--surface-muted)] moroccan-corners" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="grid gap-3">
            <div className="aspect-[3/4] animate-pulse bg-[color:var(--surface-muted)] moroccan-corners" />
            <div className="h-5 w-3/4 animate-pulse bg-[color:var(--surface-muted)] moroccan-corners-sm" />
            <div className="h-4 w-1/2 animate-pulse bg-[color:var(--surface-muted)] moroccan-corners-sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
