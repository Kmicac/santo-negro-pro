/* eslint-disable @next/next/no-img-element */

export function SNPLogo({
  className = "w-8 h-8",
  variant = "white",
}: {
  className?: string
  variant?: "white" | "dark"
}) {
  return (
    <img
      src="/brand/sn-logo.png"
      alt="Santo Negro Producciones"
      className={`${className} object-contain ${variant === "dark" ? "invert" : ""}`}
      draggable={false}
    />
  )
}

export function SNPLogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div className={`${className} rounded-lg bg-zinc-900 flex items-center justify-center p-1`}>
      <SNPLogo className="w-[70%] h-[70%]" variant="white" />
    </div>
  )
}
