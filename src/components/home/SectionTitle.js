export default function SectionTitle({ text, highlight }) {
  return (
    <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-800 md:text-3xl">
      <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
      <span>
        {text} <span className="text-emerald-600">{highlight}</span>
      </span>
    </h2>
  );
}
