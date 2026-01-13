import Footer from "../widgets/Footer/ui/Footer";
import Header from "../widgets/Home/ui/Header";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <main className="flex-1 px-4 py-8 sm:px-6">main</main>
      <Footer/>
    </div>
  );
}
