export default function Performance() {
    return (
        <div className="p-6 bg-white rounded-2xl shadow">
            <h1 className="text-2xl font-bold mb-4">Your Performance</h1>
            <div className="bg-orange-100 text-orange-600 font-semibold px-4 py-2 rounded mb-4">
                <p className="text-sm mb-2">99 pending assignment questions, solve them to boost your placement score.
My Assignments</p>
            </div>
           <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border rounded-md p-4 hover:shadow-md transition text-black w-68">
                <h2 className="font-semibold mb-2 ">Lecture</h2>
                <p className="text-xl text-black mb-4 font-bold">92%<span className="text-gray-500 text-sm"> (85/92)</span></p>
            </div>
            <div className="bg-white border rounded-md p-4 hover:shadow-md transition text-black w-68">
                <h2 className="font-semibold mb-2 ">My Assignments</h2>
                <p className="text-xl text-black mb-4 font-bold">92%<span className="text-gray-500 text-sm"> (85/92)</span></p>
            </div>
               <div className="bg-white border rounded-md p-4 hover:shadow-md transition text-black w-68">
                <h2 className="font-semibold mb-2 ">Contests</h2>
                <p className="text-xl text-black mb-4 font-bold">92%<span className="text-gray-500 text-sm"> (85/92)</span></p>
            </div>
               <div className="bg-white border rounded-md p-4 hover:shadow-md transition text-black w-68">
                <h2 className="font-semibold mb-2 ">Quizzes</h2>
                <p className="text-xl text-black mb-4 font-bold">92%<span className="text-gray-500 text-sm"> (85/92)</span></p>
            </div>
            </div>
        </div>
    );
}

