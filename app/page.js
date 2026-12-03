import Link from "next/link";
import { PETS, FILTERS } from "./component/pet";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;

  const pets = type ? PETS.filter((pet) => pet.type === type) : PETS;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-4xl text-black font-bold"> Амьтдын дэлгүүр</h1>
      <div className="mt-6 flex gap-2">
        {FILTERS.map((filter) => (
          <Link
            key={filter.label}
            href={filter.type ? `/?type=${filter.type}` : "/"}
            className={`rounded-full text-black px-4 py-2 font-semibold bg-white ${filter.type === type ? "bg-white text-orange-400 " : "bg-white text-black"} }`}
          >
            {filter.label}
          </Link>
        ))}
      </div>
      <p className="mt-6 text-slate-500">{pets.length} амьтан</p>
      <div className="mt-2 grid grid-cols-4 gap-4">
        {pets.map((pet) => (
          <div key={pet.name} className="rounded-2xl bg-white p-12 text-center">
            <p className="text-5xl">{pet.emoji} </p>
            <p className="mt-2 text-black font-semibold">{pet.name} </p>
          </div>
        ))}
      </div>
    </div>
  );
}
