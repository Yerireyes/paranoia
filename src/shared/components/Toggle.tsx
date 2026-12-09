interface ToggleProps {
  label: string
  description?: string
  checked: boolean
  onChange: () => void
}

export function Toggle({ label, description, checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl bg-ink-2 px-4 py-3 text-left"
    >
      <span>
        <span className="block font-medium">{label}</span>
        {description && <span className="block text-sm text-mute">{description}</span>}
      </span>
      <span
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? 'bg-blood' : 'bg-ink-3'}`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-bone transition-all ${checked ? 'left-6' : 'left-1'}`}
        />
      </span>
    </button>
  )
}
