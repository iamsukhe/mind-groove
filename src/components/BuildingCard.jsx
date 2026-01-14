export default function BuildingCard({
  name,
  description,
  imageUrl,
  onClose,
  onClick,
}) {
  return (
    <div
      className={`
        absolute z-10 text-black bg-white shadow-2xl overflow-hidden
        rounded-xl flex flex-col
        top-16 right-4 w-[90%] max-w-[300px]
        md:top-20 md:right-6 md:w-[70%] md:max-w-[400px]
        lg:flex-row lg:w-[60%] lg:max-w-[500px]
        xl:top-24 xl:right-12 xl:w-1/2 xl:max-w-[600px]
      `}
      role="dialog"
      aria-labelledby="building-card-title"
      aria-describedby="building-card-desc"
    >
      {/* Text / Actions */}
      <div
        className={`
          flex-1 p-4
          md:p-3
          lg:p-4
        `}
      >
        <h1
          id="building-card-title"
          className={`
            font-bold text-[1.25rem] mb-2
            md:text-[1.1rem] md:mb-1.5
            sm:text-[1rem]
          `}
        >
          {name}
        </h1>

        <p
          id="building-card-desc"
          className={`
            text-[0.9rem]
            md:text-[0.85rem]
            sm:text-[0.8rem]
          `}
        >
          {description}
        </p>

        <div
          className={`
            flex gap-2 mt-4
            md:mt-3
            sm:mt-2 sm:gap-1.5
          `}
        >
          <button
            onClick={onClose}
            className={`
              px-4 py-2 rounded-md text-white bg-[#007bff]
              text-[0.9rem]
              md:px-3 md:py-1.5 md:text-[0.85rem]
              sm:px-2.5 sm:py-1.5 sm:text-[0.8rem]
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400
              hover:opacity-90 active:opacity-80
            `}
          >
            Close
          </button>

          {onClick && (
            <button
              onClick={onClick}
              className={`
                px-4 py-2 rounded-md text-white bg-[#007bff]
                text-[0.9rem]
                md:px-3 md:py-1.5 md:text-[0.85rem]
                sm:px-2.5 sm:py-1.5 sm:text-[0.8rem]
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400
                hover:opacity-90 active:opacity-80
              `}
            >
              Open
            </button>
          )}
        </div>
      </div>

      {/* Image */}
      <div className="flex-1 sm:max-h-[150px] lg:max-h-none">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>
    </div>
  );
}
