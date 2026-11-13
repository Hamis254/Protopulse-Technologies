export function PageIntro({ title, children }) {
  return (
    <div className="border-b bg-secondary">
      <div className="container py-8 md:py-16">
        <h1 className="max-w-3xl text-2xl font-bold sm:text-3xl md:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">{children}</div>}
      </div>
    </div>
  );
}
