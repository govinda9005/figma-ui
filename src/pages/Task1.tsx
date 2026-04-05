import Card from "../components/Card";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

export default function Task1() {
  const cards = [
    { title: "Start with Clarity", description: "Step up to better learning paths.", image: img1, bgColor: "#FF7F7F" },
    { title: "Learn by Doing", description: "Practical skills, real projects.", image: img2, bgColor: "#7FD1FF" },
    { title: "Get Mentored & Supported", description: "Your personal learning guide.", image: img3, bgColor: "#A67CFF" },
    { title: "Achieve & Showcase", description: "Build your portfolio and projects.", image: img4, bgColor: "#FFD57F" },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Task 1</h1>
      <div className="grid grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </div>
  );
}