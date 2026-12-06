export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-purple-900 to-indigo-950 p-6">

      {/* Glass Card */}
      <div className="max-w-sm w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-center">

        {/* Profile Image */}
        <div className="relative w-24 h-24 mx-auto mb-5">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 blur-md opacity-70"></div>

          <img
            src="/icyke lami.jpg"
            alt="Icyke Manzano"
            className="relative w-24 h-24 rounded-full object-cover border-4 border-white/40 shadow-xl"
          />
        </div>

        {/* Name */}
        <h1 className="font-bold text-2xl text-white">
          Icyke Manzano
        </h1>

        {/* Title */}
        <p className="text-blue-100 mt-2 mb-7">
          Aspiring UI/UX Designer
        </p>

        {/* Glossy Button */}
        <button className="w-full py-3 px-4 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-900/40 border border-white/20 hover:from-blue-400 hover:to-purple-500 hover:scale-[1.02] transition duration-300">
          View Profile
        </button>

      </div>

    </main>
  );
}