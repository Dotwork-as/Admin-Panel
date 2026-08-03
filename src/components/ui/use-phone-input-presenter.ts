"use client";

import { useCallback, useMemo, useState, type ChangeEvent } from "react";

import {
  buildRawValue,
  extractNationalDigits,
  findCountryFromRaw,
  formatNationalNumber,
  getDefaultCountry,
  getMaxNationalDigits,
  type Country,
} from "./countries";

interface UsePhoneInputParams {
  value: string;
  onChange: (rawValue: string) => void;
  defaultCountryCode?: string;
}

function resolveCountry(value: string, defaultCountryCode: string): Country {
  return value
    ? findCountryFromRaw(value, defaultCountryCode)
    : getDefaultCountry(defaultCountryCode);
}

export function usePhoneInputPresenter({
  value,
  onChange,
  defaultCountryCode = "IR",
}: UsePhoneInputParams) {
  const [country, setCountry] = useState<Country>(() => resolveCountry(value, defaultCountryCode));
  const [lastSyncedValue, setLastSyncedValue] = useState(value);

  if (value !== lastSyncedValue) {
    setLastSyncedValue(value);
    if (value) {
      const detected = findCountryFromRaw(value, defaultCountryCode);
      if (detected.code !== country.code || detected.dialCode !== country.dialCode) {
        setCountry(detected);
      }
    }
  }

  const nationalDigits = useMemo(() => extractNationalDigits(value, country), [value, country]);

  const displayValue = useMemo(
    () => formatNationalNumber(nationalDigits, country.format),
    [nationalDigits, country.format],
  );

  const placeholder = useMemo(
    () => formatNationalNumber("9".repeat(getMaxNationalDigits(country.format)), country.format),
    [country.format],
  );

  const handleNationalChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.target.value;
      if (input.startsWith("+")) {
        const cleaned = `+${input.slice(1).replace(/\D/g, "")}`;
        const detected = findCountryFromRaw(cleaned, country.code);
        setCountry(detected);
        onChange(cleaned);
        return;
      }
      const digits = input.replace(/\D/g, "");
      const trimmed = digits.slice(0, getMaxNationalDigits(country.format));
      onChange(buildRawValue(country, trimmed));
    },
    [country, onChange],
  );

  const handleCountryChange = useCallback(
    (next: Country) => {
      setCountry(next);
      onChange(nationalDigits ? buildRawValue(next, nationalDigits) : "");
    },
    [nationalDigits, onChange],
  );

  return {
    country,
    displayValue,
    placeholder,
    handleNationalChange,
    handleCountryChange,
  };
}
