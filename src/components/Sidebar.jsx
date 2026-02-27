export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r p-4">
      <h1 className="text-lg font-bold mb-6">S2'25 CS+AI RU</h1>

      <nav className="space-y-2">
        <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium">
          Home
        </div>

        {[
          "CP Foundation",
          "DSA - D",
          "DSA Lab 1 - D",
          "Maths II - D",
          "WAP - D",
        ].map((item) => (
          <div
            key={item}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
          >
            {item}
          </div>
        ))}
      </nav>
    </div>
  );
}