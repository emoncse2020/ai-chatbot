import "./App.css";
import Chatbot from "./components/ui/Chatbot";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_30%)]" />
      <div className="flex min-h-screen items-center justify-center px-4 py-8">
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
