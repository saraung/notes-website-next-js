"use client";


"use client";

import Link from "next/link";

type CardProps = {
  id: string;
  title: string;
  description: string;
};

export default function Card({ id, title, description }: CardProps) {
  return (
    <Link href={`/${id}`}>
      <div className="bg-violet-400 p-6 rounded-lg cursor-pointer hover:scale-105 transition">
        <h2 className="font-bold text-lg">{title}</h2>
        <p className="mt-2 text-sm">{description}</p>
      </div>
    </Link>
  );
}



// export default function Card() {
//   return (
//     <div className="bg-violet-400 m-6 p-6 rounded-lg">
//       <h2 className="font-bold text-lg">Title</h2>
//       <p className="mt-2 text-sm">
//         Description Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Exercitationem necessitatibus tempore dicta dolorem accusantium quis pariatur voluptates ullam cum inventore, at, dolore sapiente nesciunt porro quod nisi laboriosam eum. Aspernatur!
//       </p>
//     </div>
//   );
// }
