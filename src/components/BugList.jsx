import { useState, useEffect } from "react";
import { updateBugCompletion } from "../firebase/bugService";
import {
  getBugsFromProject,
  addBugToProject,
  updateBugTitle,
  deleteBugFromProject,
  addNoteToBug,
 
} from "../firebase/bugService";

export default function BugList({ selectedProject }) {
  const [bugs, setBugs] = useState([]);
  const [bugText, setBugText] = useState("");
  const [noteText, setNoteText] = useState("");

  // Bugları projeye göre çek
  useEffect(() => {
    if (!selectedProject) return;
    const fetchBugs = async () => {
      try {
        const data = await getBugsFromProject(selectedProject.id);

        // Her bug için completed alanını ekleyelim
        const bugsWithCompleted = data.map(bug => ({
          ...bug,
          completed: bug.completed || false
        }));

        setBugs(bugsWithCompleted);
      } catch (error) {
        console.error("Bugları çekerken hata:", error);
      }
    };
    fetchBugs();
  }, [selectedProject]);

  const handleAddBug = async () => {
    if (!bugText.trim() || !selectedProject) return;
    try {
      await addBugToProject(selectedProject.id, bugText);
      setBugText("");
      const data = await getBugsFromProject(selectedProject.id);
      setBugs(data.map(bug => ({ ...bug, completed: bug.completed || false })));
    } catch (error) {
      console.error("Bug eklerken hata:", error);
    }
  };

  const handleUpdateBug = async (bugId, oldTitle) => {
    const newTitle = prompt("Yeni bug başlığı gir:", oldTitle);
    if (!newTitle || !selectedProject) return;
    try {
      await updateBugTitle(selectedProject.id, bugId, newTitle);
      const data = await getBugsFromProject(selectedProject.id);
      setBugs(data.map(bug => ({ ...bug, completed: bug.completed || false })));
    } catch (error) {
      console.error("Bug güncellerken hata:", error);
    }
  };

  const handleDeleteBug = async (bugId) => {
    if (!selectedProject) return;
    try {
      await deleteBugFromProject(selectedProject.id, bugId);
      const data = await getBugsFromProject(selectedProject.id);
      setBugs(data.map(bug => ({ ...bug, completed: bug.completed || false })));
    } catch (error) {
      console.error("Bug silerken hata:", error);
    }
  };

  const handleAddNote = async (bugId) => {
    if (!noteText.trim() || !selectedProject) return;
    try {
      await addNoteToBug(selectedProject.id, bugId, noteText);
      setNoteText("");
      const data = await getBugsFromProject(selectedProject.id);
      setBugs(data.map(bug => ({ ...bug, completed: bug.completed || false })));
    } catch (error) {
      console.error("Not eklerken hata:", error);
    }
  };

  if (!selectedProject) return null;

  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-xl font-bold mb-2">Projedeki Buglar: {selectedProject.name}</h2>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Yeni bug..."
          value={bugText}
          onChange={(e) => setBugText(e.target.value)}
          className="p-2 rounded text-black flex-1"
        />
        <button onClick={handleAddBug} className="bg-blue-500 px-3 py-1 rounded">
          Bug Ekle
        </button>
      </div>

      <ul>
        {bugs.map((bug) => (
          <li key={bug.id} className="bg-gray-700 p-2 rounded mb-2">
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
              <input
  type="checkbox"
  checked={bug.completed || false}
  onChange={async () => {
    const updatedBugs = bugs.map(b =>
      b.id === bug.id ? { ...b, completed: !b.completed } : b
    );
    setBugs(updatedBugs);

    try {
      await updateBugCompletion(selectedProject.id, bug.id, !bug.completed);
    } catch (err) {
      console.error("Tik güncellenirken hata:", err);
    }
  }}
/>
                {bug.title}
              </label>

              <div className="flex gap-1">
                <button
                  onClick={() => handleUpdateBug(bug.id, bug.title)}
                  className="bg-yellow-500 px-2 py-1 rounded"
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDeleteBug(bug.id)}
                  className="bg-red-500 px-2 py-1 rounded"
                >
                  Sil
                </button>
              </div>
            </div>

            <div className="mt-2 flex gap-2">
              <input
                type="text"
                placeholder="Not ekle..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="p-1 rounded text-black flex-1"
              />
              <button
                onClick={() => handleAddNote(bug.id)}
                className="bg-green-500 px-2 py-1 rounded"
              >
                Ekle
              </button>
            </div>

            {bug.notes && bug.notes.length > 0 && (
              <ul className="mt-2 list-disc list-inside">
                {bug.notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}