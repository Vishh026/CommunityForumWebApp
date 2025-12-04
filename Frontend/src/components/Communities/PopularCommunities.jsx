const PopularCommunities = () =>  {
  const items = [
    "c/Announcements",
    "c/ComputerScience",
    "c/StudyGroup"
  ];

  return (
    <div className="p-6 rounded-xl border border-[#E1E3EF]">
      <h3 className="text-2xl font-semibold mb-4">Popular Communities</h3>

      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-[#5869EE]/30"></div>
            <p className="text-gray-700">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PopularCommunities;
