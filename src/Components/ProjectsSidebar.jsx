import React from "react";

export default function ProjectsSidebar({ projects, onStartAddProject, onSelectProject }) {
    return (
        <aside className="w-1/3 px-8 py-16 bg-slate-900 text-slate-50 md:w-72 rounded-r-xl shadow-2xl">
  <h2 className="mb-8 font-bold uppercase md:text-xl text-slate-300 tracking-wider">
    Your Projects
  </h2> 
  <div className="mb-6">
    <button 
      onClick={onStartAddProject}
      className="w-full px-4 py-2 text-xs md:text-base font-semibold rounded-md bg-indigo-600 text-indigo-50 hover:bg-indigo-500 transition-colors shadow-md"
    >
      + Add Project
    </button>
  </div>
  <ul className="mt-8">
    {projects.map(project => (
      <li key={project.id} className="mb-2">
        <button 
          onClick={() => onSelectProject(project.id)}
          className="w-full text-left px-4 py-2.5 rounded-md text-slate-300 hover:bg-slate-800 hover:text-indigo-400 transition-all font-medium"
        >
          ✨ {project.title}
        </button>
      </li>
    ))}
  </ul>
</aside>
    );

}