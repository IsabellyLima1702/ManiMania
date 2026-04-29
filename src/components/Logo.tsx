export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const text = size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl';
  const emoji = size === 'lg' ? 'text-5xl' : size === 'sm' ? 'text-2xl' : 'text-3xl';
  return (
    <div className="flex items-center gap-2">
      <span className={`${emoji} animate-wiggle inline-block`}>🍦</span>
      <span className={`font-brand ${text} bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text text-transparent leading-tight`}>
        ManiMania
      </span>
    </div>
  );
}
