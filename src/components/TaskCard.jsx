export default function TaskCard() {
  return (
    <div className="bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition">
      <div className="text-sm text-gray-500 mb-2">WAP - D</div>

      <h3 className="font-semibold text-lg mb-2">
        Data Fetching using JavaScript,
        Introduction to API & methods
      </h3>

      <p className="text-sm text-gray-500 mb-4">
        Deadline is Feb 23rd 2026, 11:05 am
      </p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">
          0 / 5 Solved
        </span>

        <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
          Solve
        </button>
      </div>
    </div>
  );
}