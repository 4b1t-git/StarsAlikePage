import PlayStoreButton from "@/components/ui/PlayStoreButton";

/**
 * Compatibility wrapper for legacy imports (ReleaseSections). New code imports
 * `@/components/ui/PlayStoreButton` directly.
 */
export default function PlayStoreLink({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <PlayStoreButton size={compact ? "compact" : "default"} className={className} />
  );
}
