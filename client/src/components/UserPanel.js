import React from "react";
import "../styles/UserPanel.css";

function UserPanel({ users, currentUsername }) {
  return (
    <div className="user-panel">
      <h3 className="panel-title">👥 In Room</h3>
      <div className="users-list">
        {users.map((user, idx) => (
          <div
            key={user.id}
            className={`user-item ${
              user.username === currentUsername ? "current" : ""
            }`}
          >
            <div className="user-avatar">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <div className="user-name">{user.username}</div>
              <div className="user-status">
                {user.username === currentUsername ? "You" : "Partner"}
              </div>
            </div>
            <div className="online-indicator"></div>
          </div>
        ))}
      </div>
      <div className="panel-footer">
        <span className="user-count">{users.length}/2 Online</span>
      </div>
    </div>
  );
}

export default UserPanel;
