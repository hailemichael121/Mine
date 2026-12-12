/** Shared iOS-style frosted panels (no gradients). */
export function glassPanelClasses(isLight: boolean, size: "sm" | "md" | "lg" = "md"): string {
  const radius =
    size === "lg" ? "rounded-[32px]" : size === "sm" ? "rounded-[20px]" : "rounded-[28px]";

  return [
    radius,
    "border backdrop-blur-2xl backdrop-saturate-150 transition-[box-shadow,transform,border-color] duration-300",
    isLight
      ? "bg-white/[0.78] border-white/90 shadow-[0_16px_48px_rgba(15,23,42,0.09),0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.04)]"
      : "bg-white/[0.07] border-white/14 shadow-[0_20px_56px_rgba(0,0,0,0.55),0_2px_12px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_0_rgba(0,0,0,0.2)]",
  ].join(" ");
}

export function glassCardClasses(isLight: boolean, selected = false): string {
  const base = isLight
    ? "bg-white/50 border-white/75 hover:bg-white/72 shadow-[0_6px_24px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.85)]"
    : "bg-white/[0.045] border-white/10 hover:bg-white/[0.09] shadow-[0_8px_28px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)]";

  const active = isLight
    ? "bg-white/92 border-white shadow-[0_12px_36px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)] scale-[1.02]"
    : "bg-white/[0.14] border-white/28 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)] scale-[1.02]";

  return [
    "rounded-2xl border backdrop-blur-xl transition-all duration-300 ease-out",
    selected ? active : base,
  ].join(" ");
}