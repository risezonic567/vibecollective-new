const variants = {
  primary: "bg-gradient-to-r from-sky to-skyDark text-white shadow-md hover:shadow-lg",
  secondary: "bg-navy text-white hover:bg-sky",
  outline: "border border-navy bg-transparent text-navy hover:bg-navy hover:text-white",
};

export function Button({ children, href, variant = "primary", className = "", ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${variants[variant]} ${className}`;
  return href ? <a className={classes} href={href} {...props}>{children}</a> : <button className={classes} {...props}>{children}</button>;
}
