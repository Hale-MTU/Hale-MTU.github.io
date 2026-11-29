'use client'

import { useEffect, useRef } from 'react'
import { CloseIcon, MenuIcon } from '@/app/components/Icons'

/**
 * The header's links. Wide screens show them inline; narrow ones fold them,
 * with the page's action, into a sidebar that slides in from the right.
 */
export function NavMenu({
  label,
  closeLabel,
  action,
  children
}: {
  label: string
  closeLabel: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  const drawer = useRef<HTMLDialogElement>(null)

  // The sidebar is only for narrow screens, so widening the window closes it.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1181px)')
    const closeWhenWide = () => {
      if (wide.matches) drawer.current?.close()
    }
    wide.addEventListener('change', closeWhenWide)
    return () => wide.removeEventListener('change', closeWhenWide)
  }, [])

  return (
    <>
      <div className="nav-links">{children}</div>
      <button
        type="button"
        className="nav-toggle"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
      >
        <MenuIcon />
      </button>
      {/* A modal dialog keeps the focus inside, closes on Escape, and sits in
          the top layer, out of reach of the header's backdrop filter, which
          would otherwise confine a fixed panel to the header. */}
      <dialog
        ref={drawer}
        className="nav-drawer"
        aria-label={label}
        onClick={(e) => {
          // The panel covers the whole dialog, so a click on the dialog itself
          // is on the backdrop. A link to a section of this page doesn't
          // reload it, so links close the sidebar too.
          const target = e.target as Element
          if (target === e.currentTarget || target.closest('a')) {
            e.currentTarget.close()
          }
        }}
      >
        <div className="nav-drawer-panel">
          <button
            type="button"
            className="nav-toggle"
            aria-label={closeLabel}
            onClick={() => drawer.current?.close()}
          >
            <CloseIcon />
          </button>
          {children}
          {action}
        </div>
      </dialog>
    </>
  )
}
