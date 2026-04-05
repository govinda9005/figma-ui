type CardProps = {
  title: string;
  description: string;
  image: string; // path to illustration
  bgColor: string; // background color
};

export default function Card({ title, description, image, bgColor }: CardProps) {
  return (
    <div
      className="rounded-lg p-6 shadow-md flex flex-col items-start gap-4"
      style={{ backgroundColor: bgColor }}
    >
      <img src={image} alt={title} className="w-20 h-20 object-contain" />
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
}