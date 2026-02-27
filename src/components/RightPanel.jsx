export default function RightPanel() {
  return (
    <div className="w-80 space-y-6">
      <div className="bg-blue-50 rounded-2xl p-5">
        <div className="text-sm text-red-500 font-semibold mb-2">
          LIVE
        </div>

        <h3 className="font-bold text-lg mb-3">
          QOTD
        </h3>

        <button className="w-full bg-black text-white py-2 rounded-lg">
          Solve Now →
        </button>
      </div>

      <div className="bg-white rounded-2xl border p-5">
        <h3 className="font-semibold mb-3">Calendar</h3>

        <div className="text-sm text-gray-500">
          You have 0 events today
        </div>
      </div>
    </div>
  );
}