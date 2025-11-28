import React, { useState, useRef } from 'react';

// Initial list of at least five courses
const initialCourses = [
  { id: 1, name: 'Calculus I' },
  { id: 2, name: 'Data Structures' },
  { id: 3, name: 'Web Development' },
  { id: 4, name: 'Linear Algebra' },
  { id: 5, name: 'Operating Systems' },
];

const CourseList = () => {
  const [courses, setCourses] = useState(initialCourses);

  // useRef to store the item being dragged and the item it's being dragged over
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  // --- Drag Handler Functions ---

  // 1. Called when the dragging starts on an item
  const handleDragStart = (e, index) => {
    dragItem.current = index;
    // Optional: Add a class to the dragged item for visual feedback (handled in CSS)
    e.currentTarget.classList.add('dragging');
  };

  // 2. Called when the dragged item enters an item it can be dropped on
  const handleDragEnter = (e, index) => {
    dragOverItem.current = index;
    // Prevent default to allow drop
    e.preventDefault();
  };

  // 3. Called repeatedly while the dragged item is over a droppable element
  const handleDragOver = (e) => {
    e.preventDefault(); // Essential to allow a drop
  };

  // 4. Called when the item is dropped
  const handleDrop = (e) => {
    e.preventDefault();

    // 1. Create a copy of the current list
    const newCourses = [...courses];

    // 2. Get the item that was dragged
    const draggedCourse = newCourses[dragItem.current];

    // 3. Remove the dragged item from its original position
    newCourses.splice(dragItem.current, 1);

    // 4. Insert the item into the new position
    newCourses.splice(dragOverItem.current, 0, draggedCourse);

    // 5. Update state and reset refs
    setCourses(newCourses);
    dragItem.current = null;
    dragOverItem.current = null;

    // Optional: Remove the dragging class from all items
    const listItems = e.currentTarget.parentElement.querySelectorAll('li');
    listItems.forEach(item => item.classList.remove('dragging'));
  };

  return (
    <div className="course-list-app">
      <h2>📚 Simple Course List</h2>
      <p>Drag and drop the courses to rearrange their order.</p>

      <ul className="course-list">
        {courses.map((course, index) => (
          <li
            key={course.id}
            // 1. Make the list item draggable
            draggable
            
            // 2. Event handlers for drag-and-drop
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnter={(e) => handleDragEnter(e, index)}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <span className="course-number">{index + 1}.</span>
            <span className="course-name">{course.name}</span>
          </li>
        ))}
      </ul>
      
      {/* Requirement: Display the updated order */}
      <div className="updated-order">
        <h3>Current Course Order:</h3>
        <ol>
          {courses.map(course => (
            <li key={course.id}>{course.name}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default CourseList;