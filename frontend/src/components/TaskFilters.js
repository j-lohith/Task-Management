import React from 'react';

const TaskFilters = ({ filterStatus, sortOption, onFilterChange, onSortChange }) => {
  return (
    <div style={styles.container}>
      <div style={styles.filterGroup}>
        <label style={styles.label}>Filter by Status</label>
        <select
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          style={styles.select}
        >
          <option value="">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Sort by Date</label>
        <select
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
          style={styles.select}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333'
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px'
  }
};

export default TaskFilters;

