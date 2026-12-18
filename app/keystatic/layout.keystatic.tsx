// The editor lives inside the site's root layout, so cover the site header and
// footer with a full-screen surface instead of restructuring every route.
export default function KeystaticLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-white">
      {children}
    </div>
  )
}
