"use client";

import { useId, type FormEvent } from "react";
import { SpinnerIcon } from "@/components/icons";
import { RescuerSeal } from "@/components/rescuer/RescuerSeal";
import { buttonStyles } from "@/components/ui/button-styles";
import type { DonationFlow } from "@/hooks/useDonation";
import { useDonationForm } from "@/hooks/useDonationForm";
import {
  MAX_AMOUNT_MXN,
  MIN_AMOUNT_MXN,
  PRESET_AMOUNTS,
  SPONSOR_NAME_MAX_LENGTH,
} from "@/lib/donation-rules";
import { formatMxn } from "@/lib/format";
import type { Dog } from "@/types";

interface DonateFormProps {
  dog: Dog;
  flow: DonationFlow;
}

export function DonateForm({ dog, flow }: DonateFormProps) {
  const form = useDonationForm();
  const baseId = useId();
  const amountErrorId = `${baseId}-amount-error`;
  const nameHintId = `${baseId}-name-hint`;
  const phoneId = `${baseId}-phone`;
  const phoneErrorId = `${baseId}-phone-error`;
  const creating = flow.phase === "creating";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (creating) return;
    const input = form.buildInput(dog.slug);
    if (input) void flow.start(input);
  };

  const options: { value: number | "custom"; label: string }[] = [
    ...PRESET_AMOUNTS.map((amount) => ({ value: amount, label: formatMxn(amount) })),
    { value: "custom", label: "Otro" },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <fieldset disabled={creating} className="min-w-0">
        <legend className="mb-3 font-bold">¿Con cuánto quieres apoyar?</legend>
        <div className="grid grid-cols-4 gap-2.5">
          {options.map((option) => (
            <label key={String(option.value)} className="block">
              <input
                type="radio"
                name={`${baseId}-amount`}
                value={String(option.value)}
                checked={form.selection === option.value}
                onChange={() =>
                  option.value === "custom"
                    ? form.selectCustom()
                    : form.selectPreset(option.value)
                }
                className="peer sr-only"
              />
              <span className="flex min-h-14 cursor-pointer items-center justify-center rounded-2xl bg-white px-2 text-lg font-extrabold text-cafe-900 ring-2 ring-cafe-900/15 transition-colors hover:ring-cafe-900/40 peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cafe-900">
                {option.label}
              </span>
            </label>
          ))}
        </div>

        {form.selection === "custom" ? (
          <div className="mt-4">
            <label htmlFor={`${baseId}-custom`} className="mb-1.5 block font-bold">
              Otro monto (MXN)
            </label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-cafe-600"
              >
                $
              </span>
              <input
                id={`${baseId}-custom`}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                autoFocus
                placeholder="150"
                value={form.customRaw}
                onChange={(event) => form.setCustomRaw(event.target.value)}
                aria-invalid={form.amountError ? true : undefined}
                aria-describedby={form.amountError ? amountErrorId : undefined}
                className="min-h-12 w-full rounded-2xl bg-white py-2 pl-8 pr-4 text-lg font-bold ring-2 ring-cafe-900/20 placeholder:font-normal placeholder:text-cafe-600/70 focus:ring-brand-600"
              />
            </div>
            <p className="mt-1.5 text-sm text-cafe-600">
              De {formatMxn(MIN_AMOUNT_MXN)} a {formatMxn(MAX_AMOUNT_MXN)}.
            </p>
          </div>
        ) : null}

        {form.amountError ? (
          <p id={amountErrorId} role="alert" className="mt-3 font-bold text-red-800">
            {form.amountError}
          </p>
        ) : null}
      </fieldset>

      <div>
        <label htmlFor={`${baseId}-name`} className="mb-1.5 block font-bold">
          Tu nombre de padrino <span className="font-normal text-cafe-600">(opcional)</span>
        </label>
        <input
          id={`${baseId}-name`}
          type="text"
          autoComplete="off"
          maxLength={SPONSOR_NAME_MAX_LENGTH}
          placeholder="Ej. Lalo o Familia Ruiz"
          value={form.sponsorName}
          onChange={(event) => form.setSponsorName(event.target.value)}
          aria-describedby={nameHintId}
          disabled={creating}
          className="min-h-12 w-full rounded-2xl bg-white px-4 py-2 text-lg ring-2 ring-cafe-900/20 placeholder:text-cafe-600/70 focus:ring-brand-600"
        />
        <p id={nameHintId} className="mt-1.5 text-sm text-cafe-600">
          Así saldrás en la lista de padrinos de {dog.name}. Si lo dejas vacío, aparecerás como
          padrino anónimo.
        </p>
      </div>

      <div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
          <input
            type="checkbox"
            checked={form.push}
            onChange={(event) => form.setPush(event.target.checked)}
            disabled={creating}
            className="size-5 accent-brand-600"
          />
          Mándame el cobro a mi celular
        </label>
        {form.push ? (
          <div className="mt-2">
            <label htmlFor={phoneId} className="mb-1.5 block font-bold">
              Tu celular (10 dígitos)
            </label>
            <input
              id={phoneId}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="55 1234 5678"
              value={form.phone}
              onChange={(event) => form.setPhone(event.target.value)}
              disabled={creating}
              aria-invalid={form.phoneError ? true : undefined}
              aria-describedby={form.phoneError ? phoneErrorId : undefined}
              className="min-h-12 w-full rounded-2xl bg-white px-4 py-2 text-lg font-bold ring-2 ring-cafe-900/20 placeholder:font-normal placeholder:text-cafe-600/70 focus:ring-brand-600"
            />
            {form.phoneError ? (
              <p id={phoneErrorId} role="alert" className="mt-1.5 font-bold text-red-800">
                {form.phoneError}
              </p>
            ) : (
              <p className="mt-1.5 text-sm text-cafe-600">
                Te llega una notificación de CoDi a la app de tu banco. Solo la usamos para mandarte ese cobro.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {flow.error ? (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 font-bold text-red-900 ring-1 ring-red-300">
          {flow.error}
        </p>
      ) : null}

      <div>
        <RescuerSeal slug={dog.rescuerSlug} newTab className="mb-4" />
        <button
          type="submit"
          disabled={creating}
          className={buttonStyles("primary", "lg", "w-full disabled:cursor-wait disabled:opacity-80")}
        >
          {creating ? (
            <>
              <SpinnerIcon width={22} height={22} />
              Generando tu cobro…
            </>
          ) : (
            <>
              {form.push ? "Mandar cobro a mi celular por" : "Donar"}{" "}
              {form.amount !== null ? formatMxn(form.amount) : ""}
              {form.push ? "" : " con CoDi"}
            </>
          )}
        </button>
        <p className="mt-3 text-center text-sm text-cafe-600">
          Pagas desde la app de tu banco, sin comisión.
        </p>
      </div>
    </form>
  );
}
