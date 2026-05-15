const MidBanner = () => {
  return (
    <div className="my-12 md:my-16">
      {/* CENTERED CARD ONLY (NO EXTRA BACKGROUND) */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="relative h-[360px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          {/* BACKGROUND IMAGE */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url(/bg-fixed.jpg)",
              backgroundAttachment: "fixed",
            }}
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/10" />

          {/* CONTENT */}
          <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
            <div className="text-white max-w-2xl space-y-4">
              <h2 className="text-2xl md:text-4xl font-bold">
                Next-Gen Electronics at Your Fingertips
              </h2>

              <p className="text-sm md:text-base text-gray-200">
                Discover the latest tech innovations with unbeatable prices and
                free shipping on all orders.
              </p>

              <button
                className="bg-red-500 hover:bg-red-600
                           px-6 py-2 rounded-md font-semibold transition"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MidBanner;
