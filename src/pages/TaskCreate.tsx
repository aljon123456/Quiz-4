import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { createTask } from "../redux/slices/taskSlice";
import { fetchUsers } from "../redux/slices/userSlice";
import { TaskCreatePayload, User, Role } from "../types";

const TaskCreate: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading: taskLoading, error: taskError } = useAppSelector(
    (state) => state.task
  );
  const { users, isLoading: usersLoading } = useAppSelector(
    (state) => state.user
  );
  const { role } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState<TaskCreatePayload>({
    task_name: "",
    task_description: "",
    user_assigned: 0,
    start_date: "",
    end_date: "",
  });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "user_assigned" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.task_name.trim()) {
      alert("Task name is required");
      return;
    }

    if (formData.user_assigned === 0) {
      alert("Please select a user to assign");
      return;
    }

    const result = await dispatch(
      createTask({
        projectId: Number(projectId),
        payload: formData,
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
      navigate(`/project/${projectId}`);
    }
  };

  const handleBack = () => {
    navigate(`/project/${projectId}`);
  };

  // Filter users based on role
  const getAvailableUsers = (): User[] => {
    if (role === "ADMIN") {
      return users.filter((u) => u.role === "MANAGER" || u.role === "USER");
    }
    if (role === "MANAGER") {
      return users.filter((u) => u.role === "USER");
    }
    return [];
  };

  const availableUsers = getAvailableUsers();

  return (
    <div className="create-form-container">
      <div className="create-form">
        <button onClick={handleBack} className="btn btn-secondary">
          ← Back
        </button>

        <h1>Create Task</h1>

        {taskError && <div className="error-message">{taskError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="task_name">Task Name *</label>
            <input
              type="text"
              id="task_name"
              name="task_name"
              value={formData.task_name}
              onChange={handleChange}
              required
              placeholder="Enter task name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="task_description">Description</label>
            <textarea
              id="task_description"
              name="task_description"
              value={formData.task_description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={4}
            />
          </div>

          <div className="form-group">
            <label htmlFor="user_assigned">Assign To *</label>
            <select
              id="user_assigned"
              name="user_assigned"
              value={formData.user_assigned}
              onChange={handleChange}
              required
            >
              <option value={0}>-- Select User --</option>
              {usersLoading ? (
                <option>Loading users...</option>
              ) : (
                availableUsers.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.first_name} {user.last_name} ({user.role})
                  </option>
                ))
              )}
            </select>
          </div>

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
            disabled={taskLoading || usersLoading}
          >
            {taskLoading ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskCreate;
