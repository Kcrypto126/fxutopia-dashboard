import * as AllCountry from "country-flag-icons/react/1x1";
import React from "react";

export default function CurrencyToCountryFlagConverter({
  currency,
}: {
  currency: string;
}) {
  const countries = currency.split("/").map((c) => c.toUpperCase().slice(0, 2));
  const Country1 = AllCountry[countries[0] as keyof typeof AllCountry];
  const Country2 = AllCountry[countries[1] as keyof typeof AllCountry];

  return (
    <div className="w-4 h-4 relative shrink-0">
      <Country2 className="w-3 h-3 absolute top-0 left-0 rounded-full" />
      <Country1 className="w-3 h-3 absolute bottom-0 right-0 rounded-full" />
    </div>
  );
}
