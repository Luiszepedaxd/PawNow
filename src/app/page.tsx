import { DogGrid } from "@/components/dogs/DogGrid";
import { AboutRescuer } from "@/components/home/AboutRescuer";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Transparency } from "@/components/home/Transparency";
import { WhyCodi } from "@/components/home/WhyCodi";
import { getAllDogs } from "@/data/dogs";
import { rescuer } from "@/data/rescuer";
import { transparency } from "@/data/transparency";
import { buildTransparencyRows, sumEntries } from "@/lib/transparency";

export default function HomePage() {
  const dogs = getAllDogs();
  const featured = dogs[0];
  const rows = buildTransparencyRows(transparency.entries, dogs);

  return (
    <>
      {featured ? <Hero featured={featured} /> : null}
      <HowItWorks />
      <DogGrid dogs={dogs} />
      <WhyCodi />
      <AboutRescuer rescuer={rescuer} />
      <Transparency
        rows={rows}
        totalMxn={sumEntries(transparency.entries)}
        isExample={transparency.isExample}
      />
    </>
  );
}
