import { Monitor, Moon, Sun } from 'lucide-react';
import { ThemePreference, useTheme } from '../../hooks/useTheme';

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { preference, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme selection"
      className="inline-flex items-center border border-[#17120E]/15 bg-[#F7F3EC] p-0.5 dark:border-[#F7F3EC]/15 dark:bg-[#17120E]"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = preference === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] ${
              active
                ? 'bg-[#B58B46] text-[#17120E]'
                : 'text-[#17120E]/75 hover:text-[#17120E] dark:text-[#F7F3EC]/75 dark:hover:text-[#F7F3EC]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
