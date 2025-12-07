import { Country } from "@/types/Country";

export async function getCountries(): Promise<Country[]> {
  const res = await fetch("https://app.onetheatre.in/api/v1/getCountries", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch countries");
  }

  const json = await res.json();
  let data: Country[] = json?.data || [];


  const cleaned = data
    .filter((c) => {

      if (!c.name || !c.flag_svg) return false;

      const name = c.name.toLowerCase();

      const invalidPatterns = [
        "region",
        "occupied",
        "asia",
        "pacific",
        "state",
        "people",
        "republic",
        "and saba",
        "sint eustatius",
        "st.",
      ];

      if (invalidPatterns.some((word) => name.includes(word))) return false;

      if (!/^[a-zA-Z\s.'-]+$/.test(c.name)) return false;

      return true;
    })

    .filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.name === item.name)
    );

  return cleaned;
}
