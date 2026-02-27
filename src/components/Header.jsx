export default function Header() {
  return (
    <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <div className="text-sm text-gray-500">
        Download the latest version of Athena
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-yellow-100 px-3 py-1 rounded-full text-sm font-medium">
          Total XP 8,462
        </div>

        <div className="w-8 h-8 rounded-full bg-red-400 text-white flex items-center justify-center">
          MA
        </div>
      </div>
    </div>
  );
}