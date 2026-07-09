import { useNavigate } from "react-router-dom";

function ViewStudents({
  students,
  setStudents,
  setEditStudent,
}) {
  const navigate = useNavigate();

  const deleteStudent = (index) => {
    const confirmDelete = window.confirm(
      "Do you want to delete this student?"
    );

    if (confirmDelete) {
      const updatedStudents = students.filter((_, i) => i !== index);
      setStudents(updatedStudents);
      alert("Student deleted successfully");
    }
  };

  return (
    <div>
      <h2>View Students</h2>

      <table border="2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Phone</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.phone}</td>

              <td>
                <button
                  onClick={() => {
                    setEditStudent({
                      student,
                      index,
                    });

                    navigate("/add");
                  }}
                >
                  Edit
                </button>
              </td>

              <td>
                <button onClick={() => deleteStudent(index)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewStudents;