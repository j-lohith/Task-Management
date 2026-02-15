import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div style={styles.empty}>
        <p>No tasks found. Create your first task!</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#28a745';
      case 'in-progress':
        return '#ffc107';
      default:
        return '#6c757d';
    }
  };

  return (
    <div style={styles.container} >
      {tasks.map(task => (
        <div key={task._id} style={styles.taskCard} onClick={() => onEdit(task)}>
          <div style={styles.taskHeader}>
            <h3 style={styles.taskTitle}>{task.title}</h3>
            <span
              style={{
                ...styles.statusBadge,
                backgroundColor: getStatusColor(task.status)
              }}
            >
              {task.status}
            </span>
          </div>
          {task.description && (
            <p style={styles.taskDescription}>{task.description}</p>
          )}
          <div style={styles.taskFooter}>
            <span style={styles.taskDate}>
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </span>
            <div style={styles.taskActions}>
              <button
                onClick={() => onEdit(task)}
                style={styles.editButton}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task._id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  taskCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  taskHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  taskTitle: {
    margin: 0,
    color: '#333',
    flex: 1
  },
  statusBadge: {
    padding: '5px 12px',
    borderRadius: '12px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  taskDescription: {
    color: '#666',
    margin: '10px 0',
    lineHeight: '1.5'
  },
  taskFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #eee'
  },
  taskDate: {
    color: '#999',
    fontSize: '12px'
  },
  taskActions: {
    display: 'flex',
    gap: '10px'
  },
  editButton: {
    padding: '6px 12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  deleteButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  empty: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#666'
  }
};

export default TaskList;

