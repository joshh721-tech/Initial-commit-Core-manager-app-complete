import { useState } from 'react';
import ProjectsSidebar from './Components/ProjectsSidebar';
import NewProject from './Components/NewProject';
import SelectedProject from './Components/SelectedProject';

export default function App() {
  // 1. Initialize your state FIRST so it exists in memory
  const [projectsState, setProjectsState] = useState({
    selectedProjectId: undefined, // undefined = home screen, null = creating a new project
    projects: [
      {
        id: 1,
        title: 'Learn React Portals',
        description: 'Understand how portals render components outside the DOM root.',
        dueDate: '2026-06-01'
      },
      {
        id: 2,
        title: 'Build Express API',
        description: 'Transition into backend development using Node.js.',
        dueDate: '2026-06-15'
      }
    ]
  });

  // 2. Now you can safely look up data inside that state!
  const selectedProject = projectsState.projects.find(
    (project) => project.id === projectsState.selectedProjectId
  );

  function handleSelectProject(id) {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: id
      };
    });
  }

  // Switches view to display the empty input form
  function handleStartAddProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: null
      };
    });
  }

  function handleCancelAddProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: undefined
      };
    });
  }

  // Receives raw form data from NewProject.jsx, adds an ID, and saves it
  function handleAddProject(projectData) {
    setProjectsState(prevState => {
      const projectId = Math.random(); // Generates a unique ID
      const newProject = {
        ...projectData,
        id: projectId
      };

      return {
        ...prevState,
        selectedProjectId: projectId, // Instantly views the newly created project
        projects: [...prevState.projects, newProject] // Appends new project to array securely
      };
    });
  }

  // Dynamic Routing Logic
  let content;

  if (projectsState.selectedProjectId === null) {
    content = <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject}/>;
  } else if (projectsState.selectedProjectId === undefined) {
    content = <p className="text-stone-500">Select a project to view details or add a new project.</p>;
  } else {
    // If an ID is present, render the detailed viewing pane!
    content = <SelectedProject project={selectedProject} />;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar 
        projects={projectsState.projects} 
        onStartAddProject={handleStartAddProject} 
        onSelectProject={handleSelectProject}
      />
      {content}
    </main>
  );
}