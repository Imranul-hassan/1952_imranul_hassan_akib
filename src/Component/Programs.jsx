import { useLoaderData } from "react-router-dom";

const Programs = () => {
  const programsData = useLoaderData();

  const programs = programsData?.data || [];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
        All Programs
      </h1>

      {programs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((program) => (
            <div
              key={program.id}
              className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {program.program}
              </h2>
              <p className="text-gray-600">
                Ordering: {program.ordering}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No programs available.
        </p>
      )}
    </div>
  );
};

export default Programs;
