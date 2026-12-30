import React, { useState, useRef, Suspense, lazy } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CarCustomizer = lazy(() => import("./CarCustomizer"));

const carModels = [
  {
    id: 1,
    name: "Ford Mustang",
    model: "Muscle Car",
    price: "₹59,69,000",
    image: "/images/1965-ford-mustang.webp",
    titltImage: "/nobg/ford_mustang_gt_2013-wide-370x247-removebg-preview.png",
    car: "models/car6.glb"
  },
  {
    id: 2,
    name: "Ford Shelby",
    model: "GT500",
    price: "₹60,29,000",
    image: "/images/2005FordShelby.webp",
    titltImage: "/nobg/78103456-ford-mustang-shelby-gt500-4k-2-removebg-preview.png",
    car: "models/car1.glb"
  },
  {
    id: 3,
    name: "Ford Explorer",
    model: "SUV",
    price: "₹14,56,895",
    image: "/images/2011fordexplorer.webp",
    titltImage: "/nobg/2026-ford-explorer-tremor-exterior-pr-104-68599997510e0-removebg-preview.png",
    car: "models/car4.glb"
  },
  {
    id: 4,
    name: "Ford Fiesta",
    model: "ST-Line",
    price: "₹8,29,990",
    image: "/images/2009-ford-fiesta.webp",
    titltImage: "/nobg/",
    car: "models/car2.glb"
  },
  {
    id: 5,
    name: "Ford Fusion",
    model: "Titanium",
    price: "₹7,50,000",
    image: "/images/fordfusion.webp",
    titltImage: "/nobg/2019-ford-fusion-energi-titanium-101-1557786021-removebg-preview.png",
    car: "models/car3.glb"
  },
  {
    id: 6,
    name: "Porsche 911",
    model: "Sports Car",
    price: "₹62,99,000",
    image: "/images/Porsche-911.webp",
    titltImage: "/nobg/360_F_469231916_yBXAlwxLVTAvJ5JkyE2PdnjCOXUp2wwE-removebg-preview.png",
    car: "models/car7.glb"
  },
  {
    id: 7,
    name: "Lamborghini Gallardo",
    model: "Supercar",
    price: "₹62,48,295",
    image: "/images/2009-Lamborghini-Gallardo.webp",
    titltImage: "/nobg/image-removebg-preview.png",
    car: "models/car8.glb"
  },
  {
    id: 8,
    name: "Ford Crown Victoria",
    model: "Vintage",
    price: "₹8,48,295",
    image: "/images/fordclassic.webp",
    titltImage: "/nobg/628fd44e2dd267faac4f241f64d1499b-removebg-preview.png",
    car: "models/car6.glb"
  },
];

function Model() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCar, setSelectedCar] = useState(null); // ✅ State for selected car
  const prefetchedUrls = useRef(new Set());

  const prefetchCustomizer = (modelUrl) => {
    import("./CarCustomizer");
    if (!modelUrl || prefetchedUrls.current.has(modelUrl)) return;
    prefetchedUrls.current.add(modelUrl);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "fetch";
    link.href = modelUrl;
    document.head.appendChild(link);
  };

  const nextCar = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, carModels.length - 1));
  };

  const prevCar = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToCar = (index) => {
    setCurrentIndex(index);
  };

  const getVisibleCars = () => {
    const visible = [];
    for (let i = -2; i <= 2; i++) {
      const index = currentIndex + i;
      if (index >= 0 && index < carModels.length)
        visible.push({ car: carModels[index], offset: i, index });
    }
    return visible;
  };

  return (
    <div className="relative min-h-screen bg-[#020409] text-white overflow-hidden pt-24 pb-10 flex flex-col justify-between">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(10,102,255,0.16),transparent_55%)] pointer-events-none" />

      {/* If a car is selected, show CarCustomizer */}
      {selectedCar ? (
        <Suspense
          fallback={
            <div className="min-h-[80vh] flex items-center justify-center text-gray-300">
              Loading 3D Customizer...
            </div>
          }
        >
          <CarCustomizer
            carSrc={selectedCar.car}
            posterSrc={selectedCar.image}
            onClose={() => setSelectedCar(null)}
          />
        </Suspense>
      ) : (
        <>
          <div className="relative z-10 text-center px-4 mb-2">
            <div className="flex items-center justify-center gap-4 mb-2">
              <span className="h-[2px] w-10 md:w-14 bg-gradient-to-r from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
              <span className="text-sm sm:text-base font-medium tracking-wide text-gray-200">
                Select Your Ride
              </span>
              <span className="h-[2px] w-10 md:w-14 bg-gradient-to-l from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold italic tracking-tight text-white">
              Astra<span className="text-[#0A66FF]">X</span> Models
            </h1>
          </div>

          <div className="relative flex-1 flex items-center justify-center min-h-[58vh]">
            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 overflow-hidden">
              <div className="flex items-center justify-center relative h-[440px]">
                {getVisibleCars().map(({ car, offset, index }) => {
                  const isCenter = offset === 0;
                  const isAdjacent = Math.abs(offset) === 1;

                  return (
                    <div
                      key={`${car.id}-${index}`}
                      className={`absolute transition-all duration-500 ease-out will-change-transform ${isCenter
                        ? "scale-100 z-30 opacity-100"
                        : isAdjacent
                          ? "scale-75 z-20 opacity-65"
                          : "scale-50 z-10 opacity-35"
                        }`}
                      style={{
                        transform: `translateX(${offset * 500
                          }px) scale(${isCenter ? 1 : isAdjacent ? 0.75 : 0.5
                          })`,
                      }}
                    >
                      <div
                        className={`relative bg-[#080d18]/90 backdrop-blur-md rounded-2xl p-6 sm:p-7 border transition-colors ${isCenter
                          ? "border-[#0A66FF]/50 shadow-[0_0_35px_rgba(10,102,255,0.22)]"
                          : "border-white/10 shadow-lg"
                          }`}
                      >
                        <div className="relative overflow-hidden rounded-xl mb-4 bg-black/50">
                          <img
                            src={car.image}
                            alt={car.name}
                            decoding="async"
                            className="w-full h-72 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/60 to-transparent" />
                        </div>

                        <div className="space-y-2">
                          <div>
                            <h3 className="font-bold text-lg text-white">
                              {car.name}
                            </h3>
                            <p className="text-gray-400 text-sm">{car.model}</p>
                          </div>
                          <div className="text-[#3898FF] font-bold text-xl">
                            {car.price}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              onClick={prevCar}
              disabled={currentIndex === 0}
              aria-label="Previous model"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-[#080d18]/80 backdrop-blur-md hover:bg-[#0A66FF]/20 hover:border-[#0A66FF]/60 p-3 rounded-xl border border-white/15 transition-all duration-200 z-40 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextCar}
              disabled={currentIndex === carModels.length - 1}
              aria-label="Next model"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-[#080d18]/80 backdrop-blur-md hover:bg-[#0A66FF]/20 hover:border-[#0A66FF]/60 p-3 rounded-xl border border-white/15 transition-all duration-200 z-40 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
          <div className="relative z-40 pt-2">
            <div className="flex justify-center space-x-2 mb-6">
              {carModels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToCar(index)}
                  aria-label={`Select car ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === currentIndex
                    ? "bg-[#0A66FF] shadow-[0_0_10px_#0A66FF] w-8"
                    : "bg-white/25 hover:bg-white/45 w-2"
                    }`}
                />
              ))}
            </div>
            <div className="flex justify-center space-x-4">
              <button
                className="bg-[#0A66FF] hover:bg-[#1a75ff] text-white px-9 py-3 rounded-xl font-semibold shadow-[0_0_24px_rgba(10,102,255,0.45)] transition-all duration-200 cursor-pointer"
                onMouseEnter={() => prefetchCustomizer(carModels[currentIndex].car)}
                onFocus={() => prefetchCustomizer(carModels[currentIndex].car)}
                onClick={() => setSelectedCar(carModels[currentIndex])} // ✅ open customizer
              >
                Customize
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Model;
