// Client-side macro calculator. No data leaves the page.
import {
  CM_PER_IN,
  KG_PER_LB,
  LIMITS,
  calculateMacros,
  type Goal,
  type Lifestyle,
  type MacroResult,
  type Sex,
} from './macro-math.js';

interface CalcStrings {
  formulas: Record<MacroResult['formula'], string>;
  yourNote: string;
  errors: { required: string; range: string };
}

function initMacroCalculator(): void {
  const form = document.getElementById('macro-form') as HTMLFormElement | null;
  const result = document.getElementById('calc-result');
  const i18nNode = document.getElementById('calc-i18n');
  if (!form || !result || !i18nNode) return;

  const strings = JSON.parse(i18nNode.textContent || '{}') as CalcStrings;
  const lang = form.dataset.lang === 'es' ? 'es-ES' : 'en-US';
  const nf = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 });

  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
  const radioValue = (name: string) =>
    (form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? '');

  const setError = (field: HTMLInputElement, message: string | null) => {
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) {
      error.textContent = message ?? '';
      error.hidden = !message;
    }
  };

  const readNumber = (
    name: string,
    min: number,
    max: number,
    { required = true }: { required?: boolean } = {}
  ): number | null | undefined => {
    const field = input(name);
    if (!field) return undefined;
    const raw = field.value.trim().replace(',', '.');
    if (raw === '') {
      if (required) {
        setError(field, strings.errors.required);
        return undefined;
      }
      setError(field, null);
      return null;
    }
    const value = Number(raw);
    if (!Number.isFinite(value) || value < min || value > max) {
      setError(
        field,
        strings.errors.range.replace('{min}', nf.format(min)).replace('{max}', nf.format(max))
      );
      return undefined;
    }
    setError(field, null);
    return value;
  };

  const unitGroups = form.querySelectorAll<HTMLElement>('[data-units]');
  const currentUnits = () => radioValue('units') || 'metric';

  const syncUnits = () => {
    const units = currentUnits();
    unitGroups.forEach((group) => {
      const active = group.dataset.units === units;
      group.hidden = !active;
      group.querySelectorAll('input').forEach((field) => {
        field.required = active;
        if (!active) setError(field, null);
      });
    });
  };

  const show = (key: string, value: string) => {
    const node = result.querySelector<HTMLElement>(`[data-out="${key}"]`);
    if (node) node.textContent = value;
  };

  const calculate = (): boolean => {
    const age = readNumber('age', LIMITS.age[0], LIMITS.age[1]);
    let heightCm: number | null | undefined;
    let weightKg: number | null | undefined;

    if (currentUnits() === 'imperial') {
      const ft = readNumber('heightFt', 3, 7);
      const inches = readNumber('heightIn', 0, 11.5);
      const lb = readNumber('weightLb', 78, 550);
      heightCm = ft != null && inches != null ? (ft * 12 + inches) * CM_PER_IN : undefined;
      weightKg = lb != null ? lb * KG_PER_LB : undefined;
    } else {
      heightCm = readNumber('heightCm', LIMITS.heightCm[0], LIMITS.heightCm[1]);
      weightKg = readNumber('weightKg', LIMITS.weightKg[0], LIMITS.weightKg[1]);
    }

    const bodyFat = readNumber('bodyFat', LIMITS.bodyFat[0], LIMITS.bodyFat[1], { required: false });

    if (age == null || heightCm == null || weightKg == null || bodyFat === undefined) {
      return false;
    }

    const output = calculateMacros({
      sex: (radioValue('sex') || 'female') as Sex,
      age,
      heightCm,
      weightKg,
      bodyFat,
      lifestyle: (form.elements.namedItem('lifestyle') as HTMLSelectElement).value as Lifestyle,
      trainingDays: Number((form.elements.namedItem('trainingDays') as HTMLSelectElement).value),
      goal: (form.elements.namedItem('goal') as HTMLSelectElement).value as Goal,
    });

    show('calories', nf.format(output.calories));
    show('proteinG', String(output.proteinG));
    show('carbsG', String(output.carbsG));
    show('fatG', String(output.fatG));
    show('proteinPct', String(output.proteinPct));
    show('carbsPct', String(output.carbsPct));
    show('fatPct', String(output.fatPct));
    show('bmr', nf.format(output.bmr));
    show('multiplier', nf.format(output.multiplier));
    show('tdee', nf.format(output.tdee));
    show('formula', strings.formulas[output.formula]);
    show('note', strings.yourNote);
    const floor = result.querySelector<HTMLElement>('[data-out="carbFloor"]');
    if (floor) floor.hidden = !output.carbFloorApplied;
    return true;
  };

  form.addEventListener('change', (event) => {
    if ((event.target as HTMLInputElement).name === 'units') syncUnits();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!calculate()) {
      form.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    if (window.matchMedia('(max-width: 900px)').matches) {
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  syncUnits();
}

document.addEventListener('DOMContentLoaded', initMacroCalculator);
