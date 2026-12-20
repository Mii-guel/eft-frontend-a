export default function TarjetaCifra({ titulo, valor }) {
  return (
    <div className="rounded-xl bg-white p-5 text-center shadow-sm ring-1 ring-stone-200">
      <p className="text-3xl font-bold text-biblioteca-700">{valor}</p>
      <p className="mt-1 text-sm text-stone-600">{titulo}</p>
    </div>
  );
}
