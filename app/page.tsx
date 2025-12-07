import CountryList from "@/components/CountryList";
import { getCountries } from "@/lib/getCountries";
import { Suspense } from "react";

export async function Home() {
  const countries = await getCountries();

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-semibold mb-4">Countries</h1>
      <CountryList countries={countries} />
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Home />
    </Suspense>
  );
}
