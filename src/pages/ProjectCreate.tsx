import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { createProject } from "../redux/slices/projectSlice";
import { ProjectCreatePayload } from "../types";

const ProjectCreate: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.project);
  const { role } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState<ProjectCreatePayload>({
    project_name: "",
    project_description: "",
    user_assigned: [],
    start_date: "",
    end_date: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.project_name.trim()) {
      alert("Project name is required");
      return;
    }

    const result = await dispatch(createProject(formData));
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    navigate("/dashboard");
  };

  return (
    <div className="create-form-container">
      <div className="create-form">
        <button onClick={handleBack} className="btn btn-secondary">
          ← Back
        </button>

        <h1>Create Project</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="project_name">Project Name *</label>
            <input
              type="text"
              id="project_name"
              name="project_name"
              value={formData.project_name}
              onChange={handleChange}
              required
              placeholder="Enter project name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="project_description">Description</label>
            <textarea
              id="project_description"
              name="project_description"
              value={formData.project_description}
              onChange={handleChange}
              placeholder="Enter project description"
              rows={4}
            />
          </div>

          {role === "ADMIN" && (
            <div className="form-group">
              <label htmlFor="user_assigned">Assign to (Manager only)</label>
              <input
                type="text"
                id="user_assigned"
                placeholder="User IDs (comma-separated)"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    user_assigned: e.target.value
                      .split(",")
                      .map((id) => Number(id.trim()))
                      .filter((id) => !isNaN(id)),
                  }))
                }
              />
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start_date">Start Date *</label>
              <input
                type="date"
                id="start_date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="end_date">End Date *</label>
              <input
                type="date"
                id="end_date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? "Creating..." : "Create Project"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProjectCreate;
