function SchoolMenu({ onSelectSubject, onClose }) {
  const subjects = [
    {
      id: "english",
      name: "English",
      imgSrc: "/assets/school-menu/english.jpg",
    },
    {
      id: "maths",
      name: "Maths",
      imgSrc: "/assets/school-menu/math.jpg",
    },
    {
      id: "science",
      name: "Science",
      imgSrc: "/assets/school-menu/science.jpg",
    },
    {
      id: "basic-knowledge",
      name: "Basic Knowledge",
      imgSrc: "/assets/school-menu/basic-knowledge.jpg",
    },
  ];

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-2 md:p-4"
      style={{
        backgroundImage: "url('/assets/school-menu/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30 z-[-1] pointer-events-none" />
      <div className="rounded-xl p-4 md:p-6 max-w-md w-full flex flex-col items-center">
        <img
          src="/assets/school-menu/logo.png"
          alt="School Logo"
          className="w-40 md:w-48 mb-4 md:mb-6 cursor-pointer hover:scale-105 transition-transform duration-300"
        />

        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 w-full">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              onClick={() => onSelectSubject(subject.id)}
              className="cursor-pointer"
            >
              <img
                src={subject.imgSrc}
                alt={subject.name}
                className="w-full h-full rounded-md object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <img
          src="/assets/school-menu/back.png"
          alt="Back to World"
          onClick={onClose}
          className="w-16 md:w-20 mb-2 md:mb-4 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
}

export default SchoolMenu;
