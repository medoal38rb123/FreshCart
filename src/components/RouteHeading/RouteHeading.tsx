type RouteHeadingProps = {
  title: string;
};

export default function RouteHeading({ title }: RouteHeadingProps) {
  return (
    <main className="mx-auto min-h-[50vh] w-full max-w-7xl px-6 py-12 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
    </main>
  );
}
