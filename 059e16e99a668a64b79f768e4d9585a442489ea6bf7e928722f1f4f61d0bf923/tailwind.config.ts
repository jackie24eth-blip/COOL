import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let themeExtend: Record<string, unknown> = {};
let legacyCssVariables: Record<string, string> = {};
try {
  const themePath = path.resolve(__dirname, 'src/data/theme.json');
  if (fs.existsSync(themePath)) {
    const rawTheme = JSON.parse(fs.readFileSync(themePath, 'utf-8')) as Record<string, unknown>;
    const cssVariables = rawTheme.cssVariables;
    if (cssVariables && typeof cssVariables === 'object' && !Array.isArray(cssVariables)) {
      const vars: Record<string, string> = {};
      for (const [name, value] of Object.entries(cssVariables)) {
        if (typeof value === 'string' && name.startsWith('--')) {
          vars[name] = value;
        }
      }
      legacyCssVariables = vars;
    }
    const { cssVariables: _ignoredCssVariables, ...restTheme } = rawTheme;
    themeExtend = restTheme;
  }
} catch {
  // Use empty theme extension when parsing fails.
}

function flattenColorsToVars(
  colors: Record<string, unknown>,
  prefix = ''
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(colors)) {
    if (value == null) continue;
    const name = prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'string') {
      vars[name] = value;
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(vars, flattenColorsToVars(value as Record<string, unknown>, name));
    }
  }
  return vars;
}

function flattenStringThemeValues(
  values: Record<string, unknown>,
  prefix = ''
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(values)) {
    if (value == null) continue;
    const name = prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'string') {
      vars[name] = value;
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(vars, flattenStringThemeValues(value as Record<string, unknown>, name));
    }
  }
  return vars;
}

function toKebabCase(value: string): string {
  return value
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function toCamelCase(value: string): string {
  return value.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());
}

const TOKEN_NAME_ALIASES: Record<
  'color' | 'radius' | 'shadow',
  Record<string, readonly string[]>
> = {
  color: {
    background: ['bg'],
  },
  radius: {},
  shadow: {},
};

function expandTokenNamesWithAliases(
  category: 'color' | 'radius' | 'shadow',
  kebabName: string
): string[] {
  const names = new Set<string>([kebabName]);
  const [head, ...rest] = kebabName.split('-');
  const aliases = TOKEN_NAME_ALIASES[category][head] || [];
  for (const aliasHead of aliases) {
    names.add([aliasHead, ...rest].join('-'));
  }
  return Array.from(names);
}

function setTokenVar(
  target: Record<string, string>,
  category: 'color' | 'radius' | 'shadow',
  resolvedName: string,
  value: string
) {
  target[`--${category}-${resolvedName}`] = value;
  const camelName = toCamelCase(resolvedName);
  if (camelName !== resolvedName) {
    target[`--${category}-${camelName}`] = value;
  }
}

function assignTokenVar(
  target: Record<string, string>,
  category: 'color' | 'radius' | 'shadow',
  name: string,
  value: string
) {
  const kebabName = toKebabCase(name);
  for (const resolvedName of expandTokenNamesWithAliases(category, kebabName)) {
    if (resolvedName.endsWith('-default')) {
      const baseName = resolvedName.slice(0, -'-default'.length);
      if (!baseName) continue;
      // Canonical token for DEFAULT branch: --color-background
      setTokenVar(target, category, baseName, value);
      // Compatibility aliases for model/user generated references.
      target[`--${category}-${baseName}-DEFAULT`] = value;
      target[`--${category}-${baseName}-default`] = value;
      const camelBaseName = toCamelCase(baseName);
      if (camelBaseName !== baseName) {
        target[`--${category}-${camelBaseName}-DEFAULT`] = value;
        target[`--${category}-${camelBaseName}-default`] = value;
      }
      continue;
    }
    setTokenVar(target, category, resolvedName, value);
  }
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{ts,tsx,js,jsx,html,json}'],
  theme: {
    extend: themeExtend,
  },
  plugins: [
    function ({
      addBase,
      theme,
    }: {
      addBase: (styles: Record<string, Record<string, string>>) => void;
      theme: (path: string) => unknown;
    }) {
      const colors = theme('colors') as Record<string, unknown> | undefined;
      const root: Record<string, string> = {};

      if (colors && typeof colors === 'object') {
        const colorVars = flattenColorsToVars(colors);
        for (const [name, value] of Object.entries(colorVars)) {
          assignTokenVar(root, 'color', name, value);
        }
      }

      const radii = theme('borderRadius') as Record<string, unknown> | undefined;
      if (radii && typeof radii === 'object') {
        const radiusVars = flattenStringThemeValues(radii);
        for (const [name, value] of Object.entries(radiusVars)) {
          assignTokenVar(root, 'radius', name, value);
        }
      }

      const shadowSources = [
        theme('boxShadow') as Record<string, unknown> | undefined,
        theme('shadows') as Record<string, unknown> | undefined,
      ].filter(
        (source): source is Record<string, unknown> => Boolean(source) && typeof source === 'object'
      );
      for (const shadowSource of shadowSources) {
        const shadowVars = flattenStringThemeValues(shadowSource);
        for (const [name, value] of Object.entries(shadowVars)) {
          assignTokenVar(root, 'shadow', name, value);
        }
      }

      const mergedRoot = { ...legacyCssVariables, ...root };
      if (Object.keys(mergedRoot).length > 0) {
        // Legacy `cssVariables` are applied first, then Tailwind theme tokens override on conflicts.
        addBase({ ':root': mergedRoot });
      }
    },
  ],
};
