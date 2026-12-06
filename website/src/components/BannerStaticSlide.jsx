import Image from "next/image";

export default function BannerStaticSlide() {
  return (
    <div id="banner-static" className="bg-gray-50 overflow-hidden pt-14 md:pt-0">
      <div className="container h-[60vh] md:h-[100vh] 2xl:h-[calc(100vh-80px)] flex flex-col lg:flex-row items-center">
        <div className="flex-1 flex flex-col justify-center">
          <div className="max-w-[600px]">
            <h1 className="text-3xl md:text-6xl font-bold text-primary">
              TrueFace Series Device{" "}
              <span className="text-secondary">with 2 Year Warranty</span>
            </h1>
            <hr className="w-1/3 rounded-2xl h-1.5 mt-2 md:h-2 bg-primary border-0" />
            <p className="text-md md:text-lg text-gray-600 mt-5 leading-relaxed">
              Revolutionary biometric attendance system with advanced HRM
              integration.
            </p>
          </div>
          <div className="relative max-w-[400px] h-[100px] mt-9 hidden md:block">
            <Image
              src="/images/sliders/home/Features-icon.png"
              alt="Features"
              fill
              className="object-contain brightness-0 contrast-200"
              sizes="(max-width: 768px) 80vw, 40vw"
            />
          </div>
        </div>
        <div className="flex-1 mt-5 md:mt-0">
          <div className="relative w-[280px] h-[190px] md:w-[600px] md:h-[500px] 2xl:w-[750px]">
            <Image
              src="/images/sliders/home/trueface-products.png"
              alt="time-attendance-device"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 80vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
