// The editor lives inside the site's root layout, so cover the site header and
// footer with a full-screen surface instead of restructuring every route.
export default function KeystaticLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* Keystar renders menus, dialogs and toasts in a portal at the end of
          <body> (an isolated, z-index:auto stacking context). Lift it above
          this overlay, or every popover, including the theme menu, is hidden. */}
      <style>{`body > .kui-theme { position: relative; z-index: 101; }`}</style>
      <div className="fixed inset-0 z-[100] overflow-auto bg-[var(--kui-color-background-surface)]">
        {children}
      </div>
    </>
  )
}
