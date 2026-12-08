import { DogGrid } from "@/components/dogs/DogGrid";
import { AboutRescuer } from "@/components/home/AboutRescuer";
import { DemoSection } from "@/components/home/DemoSection";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhatIsPawNow } from "@/components/home/WhatIsPawNow";
import { Transparency } from "@/components/transparency/Transparency";
import { WhyCodi } from "@/components/home/WhyCodi";
import { rescuerOfTheMonth } from "@/data/rescuers";
import { transparency } from "@/data/transparency";
import { getDogsLive } from "@/lib/dogs-live";
import { buildDogLedgers, buildTransparencyRows, sumEntries } from "@/lib/transparency";

// Debe ser literal (Next no acepta un import aquí); igual a PROGRESS_REVALIDATE.
export const revalidate = 30;

export default async function HomePage() {
  const dogs = await getDogsLive();
  // El inicio solo muestra lomitos que siguen juntando su meta.
  const activeDogs = dogs.filter((dog) => !dog.completed);
  const featured = activeDogs[0];
  const rows = buildTransparencyRows(transparency.entries, dogs);

  return (
    <>
      {featured ? <Hero featured={featured} /> : null}
      <WhatIsPawNow />
      <DemoSection />
      <HowItWorks />
      <DogGrid dogs={activeDogs} />
      <WhyCodi />
      <AboutRescuer rescuer={rescuerOfTheMonth} />
      <Transparency
        rows={rows}
        ledgers={buildDogLedgers(dogs, transparency.entries)}
        totalSpentMxn={sumEntries(transparency.entries)}
      />
    </>
  );
}
