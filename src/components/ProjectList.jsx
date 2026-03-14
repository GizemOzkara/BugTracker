import { useState, useEffect } from "react";
import { getProjects, addProject, updateProjectName, deleteProject } from "../firebase/bugService";

export default function ProjectList({ selectedProject, setSelectedProject }) {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");

  // Projeleri Firestore'dan çek
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Projeleri çekerken hata:", error);
      }
    };
    fetchProjects();
  }, []);

  // Yeni proje ekle
  const handleAddProject = async () => {
    if (!projectName.trim()) return;
    try {
      await addProject(projectName);
      setProjectName("");
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Proje eklerken hata:", error);
    }
  };

  // Proje adını güncelle
  const handleUpdateProject = async (projectId, oldName) => {
    const newName = prompt("Yeni proje adını gir:", oldName);
    if (!newName) return;
    try {
      await updateProjectName(projectId, newName);
      const data = await getProjects();
      setProjects(data);
      // Eğer güncellenen proje seçiliyse güncellenmiş olarak ayarla
      if (selectedProject?.id === projectId) {
        setSelectedProject(data.find((p) => p.id === projectId));
      }
    } catch (error) {
      console.error("Proje güncellerken hata:", error);
    }
  };

  // Projeyi sil
  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Bu projeyi silmek istediğine emin misin?")) return;
    try {
      await deleteProject(projectId);
      const data = await getProjects();
      setProjects(data);
      // Silinen proje seçiliyse seçimi kaldır
      if (selectedProject?.id === projectId) setSelectedProject(null);
    } catch (error) {
      console.error("Proje silerken hata:", error);
    }
  };

  return (
    <div className="mb-6 w-full">
      {/* Proje ekleme alanı */}
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Yeni proje adı..."
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="p-2 rounded text-black flex-1"
        />
        <button
          onClick={handleAddProject}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Proje Ekle
        </button>
      </div>

      {/* Proje listesi */}
      <div className="flex flex-wrap gap-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`px-3 py-1 rounded cursor-pointer ${
              selectedProject?.id === project.id ? "bg-blue-600" : "bg-gray-700"
            } flex items-center gap-2`}
            onClick={() => setSelectedProject(project)}
          >
            <span>{project.name}</span>

            {/* Düzenle butonu */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // Proje seçimini engelle
                handleUpdateProject(project.id, project.name);
              }}
              className="bg-yellow-500 hover:bg-yellow-600 px-2 py-1 rounded text-sm"
            >
              Düzenle
            </button>

            {/* Sil butonu */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // Proje seçimini engelle
                handleDeleteProject(project.id);
              }}
              className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm"
            >
              Sil
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}