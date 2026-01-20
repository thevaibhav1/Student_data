import { useState } from "react";
import StudentList from "./StudentList";
const StudentForm = () => {
  const [std_data, setStudentData] = useState({
    name: "",
    age: "",
    grade: "",
  });
  const [students, setStudents] = useState([]);
  const handleStudentData = (e) => {
    const { name, value } = e.target;

    setStudentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClear = (e) => {
    e.preventDefault();
    setStudentData({
      name: "",
      age: "",
      grade: "",
    });
  };
  const handleDelete = (indexToDelete) => {
    setStudents((prev) => prev.filter((_, index) => index !== indexToDelete));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudents((prev) => [...prev, std_data]);
    setStudentData({
      name: "",
      age: "",
      grade: "",
    });
  };

  return (
    <div>
      <h1>Student Entry Form</h1>
      <p>Add students and review the list below.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={std_data.name}
            onChange={handleStudentData}
            placeholder="e.g. MS Dhoni"
          />
        </div>

        <div>
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={std_data.age}
            onChange={handleStudentData}
            placeholder="e.g. 14"
          />
        </div>

        <div>
          <label>Grade</label>
          <select
            name="grade"
            value={std_data.grade}
            onChange={handleStudentData}
          >
            <option value="">Select grade</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
            <option value="4">Class 4</option>
            <option value="5">Class 5</option>
            <option value="6">Class 6</option>
            <option value="7">Class 7</option>
            <option value="8">Class 8</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
        </div>

        <button type="submit">Add Student</button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </form>
      {students.length > 0 ? (
        <StudentList students={students} onDelete={handleDelete} />
      ) : (
        <p>No students added yet.</p>
      )}
    </div>
  );
};

export default StudentForm;
