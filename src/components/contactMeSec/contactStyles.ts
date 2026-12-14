export function contactFieldClasses(
  isLight: boolean,
  options: { error?: boolean; focused?: boolean } = {},
): string {
  const { error = false, focused = false } = options;

  return [
    "w-full rounded-md border px-3 py-2 text-sm transition-colors duration-150",
    "focus:outline-none focus-visible:ring-1",
    isLight
      ? "bg-transparent border-slate-300 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-400/50 focus-visible:border-slate-400"
      : "bg-transparent border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white/30 focus-visible:border-white/35",
    error
      ? "border-red-500/60 focus-visible:ring-red-400/40"
      : focused
        ? isLight
          ? "border-slate-400"
          : "border-white/30"
        : "",
  ].join(" ");
}

export function contactMutedText(isLight: boolean): string {
  return isLight ? "text-slate-500" : "text-white/50";
}

export function contactDivider(isLight: boolean): string {
  return isLight ? "border-slate-200" : "border-white/10";
}