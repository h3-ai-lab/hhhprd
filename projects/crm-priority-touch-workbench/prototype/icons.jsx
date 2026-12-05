function Icon({ name, size = 18, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: `icon ${className}`.trim(),
    "aria-hidden": "true"
  };

  const paths = {
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1"></rect>
        <rect x="14" y="4" width="6" height="6" rx="1"></rect>
        <rect x="4" y="14" width="6" height="6" rx="1"></rect>
        <rect x="14" y="14" width="6" height="6" rx="1"></rect>
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5"></circle>
        <path d="M12 7.5v5l3.2 2"></path>
      </>
    ),
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2"></rect>
        <path d="M8 3v4M16 3v4M3.5 10h17"></path>
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="8.5"></circle>
        <path d="m8.2 12.2 2.5 2.5 5.2-5.4"></path>
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.2"></circle>
        <path d="M5.3 20c.7-4.5 2.9-6.7 6.7-6.7s6 2.2 6.7 6.7"></path>
      </>
    ),
    phone: (
      <path d="M7.3 4.2 9.8 4l2 5-2.2 1.4a15.4 15.4 0 0 0 4 4L15 12.2l5 2-.2 2.5c-.2 1.5-1.4 2.5-3.1 2.3-5.8-.7-10.6-5.5-11.3-11.3-.2-1.7.7-2.9 2-3.5Z"></path>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.2"></circle>
        <path d="m15.4 15.4 4.2 4.2"></path>
      </>
    ),
    bell: (
      <>
        <path d="M18 9.5a6 6 0 0 0-12 0c0 6-2.7 6.3-2.7 8.2h17.4C20.7 15.8 18 15.5 18 9.5Z"></path>
        <path d="M10 21h4"></path>
      </>
    ),
    chevronDown: <path d="m8 10 4 4 4-4"></path>,
    chevronRight: <path d="m9 18 6-6-6-6"></path>,
    more: (
      <>
        <circle cx="5" cy="12" r="1"></circle>
        <circle cx="12" cy="12" r="1"></circle>
        <circle cx="19" cy="12" r="1"></circle>
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18"></path>,
    list: (
      <>
        <path d="M8 6h12M8 12h12M8 18h12"></path>
        <circle cx="4" cy="6" r=".8"></circle>
        <circle cx="4" cy="12" r=".8"></circle>
        <circle cx="4" cy="18" r=".8"></circle>
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="8.5"></circle>
        <path d="M12 11v5M12 8h.01"></path>
      </>
    ),
    arrowUp: <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"></path>,
    arrowRight: <path d="M5 12h14M14 7l5 5-5 5"></path>,
    refresh: (
      <>
        <path d="M20 7v5h-5"></path>
        <path d="M18.2 16a8 8 0 1 1 .5-9.2L20 12"></path>
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16"></path>,
    filter: <path d="M4 6h16M7 12h10M10 18h4"></path>,
    play: <path d="m9 7 8 5-8 5V7Z"></path>,
    order: (
      <>
        <path d="M6 3.5h9l3 3v14H6z"></path>
        <path d="M9 9h6M9 13h6M9 17h4"></path>
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="11" height="11" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </>
    ),
    trial: (
      <>
        <rect x="3.5" y="5" width="17" height="14" rx="2"></rect>
        <path d="M8 9h8M8 13h5"></path>
      </>
    ),
    funnel: (
      <>
        <path d="M4 5h16l-6.2 7.1v5.5L10.2 20v-7.9z"></path>
      </>
    )
  };

  return <svg {...common}>{paths[name] || paths.grid}</svg>;
}

Object.assign(window, { Icon });
