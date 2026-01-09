type NotePageProps = {
  params: {
    id: string;
  };
};

export default async function NotePage({ params }: NotePageProps) {
      const { id } = await params;// ← server log
  return (
    <div className="min-h-screen bg-black text-white p-12">
      <h1 className="text-3xl font-bold">
        Note ID: {id}
      </h1>

      <p className="mt-4 text-gray-300">
        This is the detail page for note {id}.
      </p>
    </div>
  );
}

// type PageProps = {
//   params: Promise<{
//     id: string;
//   }>;
// };

// export default async function Page({ params }: PageProps) {
//   const { id } = await params;

//   console.log("ID =", id);

//   return (
//     <div>
//       <h1>ID: {id}</h1>
//     </div>
//   );
// }
