import { useState } from "react";
import ProjectList from "../components/ProjectList";
import BugList from "../components/BugList";

export default function Dashboard({ user, setUser }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 flex flex-col items-center">
      
      {/* Sayfanın üst kısmı */}
      <header className="w-full flex justify-between items-center mb-6 max-w-4xl">
        <div className="text-center flex-1">
          <h1 className="text-4xl font-bold">✨BUG TRACKER✨</h1>
          <p className="text-gray-300 text-lg mt-1">Hata Takibi ve Yönetimi 👨‍💻</p>
        </div>

        {/* Logout butonu sağ üstte */}
        <button
          onClick={() => setUser(null)}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded ml-4"
        >
          ⏻
        </button>
      </header>

      {/* Ortadaki içerik: proje ve bug listesi */}
      <div className="flex flex-col items-center gap-6 bg-gray-800 p-6 rounded shadow-lg w-full max-w-4xl">
        
        {/* Proje ekleme ve listeleme */}
        <ProjectList
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />

        {/* Sadece proje seçildiyse bug listesi */}
        {selectedProject && <BugList selectedProject={selectedProject} />}
      </div>
    </div>
  );
}