import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProjectDetail } from "../redux/slices/projectSlice";
import { Task } from "../types";

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { projectDetail, isLoading, error } = useAppSelector(
    (state) => state.project
  );
  const { role } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (projectId) {
      dispatch(fetchProjectDetail(Number(projectId)));
    }
  }, [dispatch, projectId]);

  const handleCreateTask = () => {
    navigate(`/project/${projectId}/task/create`);
  };

  const handleBack = () => {
    navigate("/dashboard");
  };

  if (isLoading) {
    return <div className="loading">Loading project details...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!projectDetail) {
    return <div className="empty-state">Project not found</div>;
  }

  return (
    <div className="project-detail">
      <button onClick={handleBack} className="btn btn-secondary">
        ← Back to Dashboard
      </button>

      <div className="project-header">
        <h1>{projectDetail.project_name}</h1>
        <span className={`status status-${projectDetail.status}`}>
          {projectDetail.status}
        </span>
      </div>

      <div className="project-info">
        <div className="info-grid">
          <div className="info-item">
            <label>Description:</label>
            <p>{projectDetail.project_description || "-"}</p>
          </div>
          <div className="info-item">
            <label>Hours Consumed:</label>
            <p>{projectDetail.hours_consumed}</p>
          </div>
          <div className="info-item">
            <label>Start Date:</label>
            <p>{new Date(projectDetail.start_date).toLocaleDateString()}</p>
          </div>
          <div className="info-item">
            <label>End Date:</label>
            <p>{new Date(projectDetail.end_date).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="tasks-section">
        <div className="tasks-header">
          <h2>Tasks</h2>
          {(role === "ADMIN" || role === "MANAGER") && (
            <button onClick={handleCreateTask} className="btn btn-primary">
              Create Task
            </button>
          )}
        </div>

        {projectDetail.tasks && projectDetail.tasks.length > 0 ? (
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Hours</th>
                <th>Assigned To</th>
                <th>Start Date</th>
                <th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {projectDetail.tasks.map((task: Task) => (
                <tr key={task.id}>
                  <td>{task.task_name}</td>
                  <td>{task.task_description || "-"}</td>
                  <td>
                    <span className={`status status-${task.status}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>{task.hours_consumed}</td>
                  <td>{task.user_assigned}</td>
                  <td>{new Date(task.start_date).toLocaleDateString()}</td>
                  <td>{new Date(task.end_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No tasks for this project</div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
