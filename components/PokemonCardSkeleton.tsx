export default function PokemonCardSkeleton() {
  return (
    <div className="rounded-xl p-4 text-center hover:shadow-lg flex flex-row bg-[#ccc]  ">
      <div className="flex flex-col w-[50%] items-center">
        <div className="mx-auto mt-2 h-4 w-24 animate-pulse rounded bg-gray-200 mb-1" />

        <div className="bg-[#ffffff3a] rounded-2xl w-[75%] h-5 mb-1"></div>
      </div>
      <div className="flex flex-row w-[50%] items-center">
        <div className="h-28 w-28 mx-auto animate-pulse rounded-lg bg-gray-200"></div>
        <div className="mx-auto mt-2 h-6 w-6 animate-pulse rounded-full bg-gray-200 ml-1" />
      </div>
    </div>
  );
}
