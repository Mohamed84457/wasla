
import Image from "next/image";

interface ITextailImage {
  image: string;
  mainText?: string;
  secondryText?: string;
  height?: number;
  width?: number;
}

const TeaxialImage = ({
  image,
  mainText,
  secondryText,
  height = 200,
  width = 300,
}: ITextailImage) => {
  return (
    <div
      className="group relative overflow-hidden rounded-xl"
      style={{ height, width }}
    >
      <Image
        src={image}
        alt={mainText ?? "Service image"}
        fill
        sizes={`${width}px`}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-text/90 via-primary-text/20 to-transparent" />

      {/* Text content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        {mainText && (
          <h2 className="text-lg font-bold text-success-color drop-shadow-md">
            {mainText}
          </h2>
        )}

        {secondryText && (
          <p className="mt-1 text-sm leading-relaxed text-primary-foreground/90 drop-shadow-sm">
            {secondryText}
          </p>
        )}
      </div>
    </div>
  );
};

export default TeaxialImage;
