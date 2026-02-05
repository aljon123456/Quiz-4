import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProjects } from "../redux/slices/projectSlice";
import { Project } from "../types";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { projects, isLoading, error } = useAppSelector(
    (state) => state.project
  );
  const { role } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleProjectClick = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  const handleCreateProject = () => {
    navigate("/project/create");
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Projects</h1>
        {role === "ADMIN" && (
          <button onClick={handleCreateProject} className="btn btn-primary">
            Create Project
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {isLoading ? (
        <div className="loading">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="empty-state">No projects found</div>
      ) : (
        <div className="projects-table">
          <table>
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Hours Consumed</th>
                <th>Start Date</th>
                <th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project: Project) => (
                <tr
                  key={project.id}
                  onClick={() => handleProjectClick(project.id)}
                  className="clickable-row"
                >
                  <td>{project.project_name}</td>
                  <td>{project.project_description || "-"}</td>
                  <td>
                    <span className={`status status-${project.status}`}>
                      {project.status}
                    </span>
                  </td>
                  <td>{project.hours_consumed}</td>
                  <td>{new Date(project.start_date).toLocaleDateString()}</td>
                  <td>{new Date(project.end_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
