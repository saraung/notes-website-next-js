import Card from "../components/Card";

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <h1 className="text-4xl font-bold text-white text-center my-6">
        Welcome to Notes App
      </h1>

      <div className="grid gap-6 p-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card id="1" title="Note 1" description="This is a note" />
        <Card id="2" title="Note 2" description="This is another note" />
        <Card id="3" title="Note 3" description="This is yet another note" />
        <Card id="4" title="Note 4" description="This is a different note" />
        <Card id="5" title="Note 5" description="This is a sample note" />
        <Card id="6" title="Note 6" description="This is a test note" />
      </div>
    </div>
  );
}
