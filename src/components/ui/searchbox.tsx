
interface Engine {
  logoUrl: string;
  name: string;
}

interface SearchBoxProps {
  engine: Engine;
  onSearchChange: (value: string) => void; // callback to parent
}

export default function SearchBox({ engine, onSearchChange }: SearchBoxProps) {
  return (
    <div className="flex bg-[#2b2a33] flex-row items-center justify-start w-4/5 sm:w-2/3 md:w-1/3 p-2.5 m-2.5 rounded-lg">
      <img
        className="w-6 h-6 mr-2.5"
        src={engine.logoUrl}
        alt={`${engine.name} logo`}
      />
      <input
        className="flex-1 min-w-0 p-2.5 border-0 bg-transparent text-white outline-none text-base"
        type="text"
        placeholder={`Search with ${engine.name} or enter address`}
        onChange={(e) => onSearchChange(e.target.value)} // call parent
      />
    </div>
  );
}
