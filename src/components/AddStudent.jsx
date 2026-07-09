
// import { useState } from "react";
// import "./App.css";

// import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import AddStudent from "./components/AddStudent";
// import ViewStudents from "./components/ViewStudents";
// import { Routes, Route } from "react-router-dom";

// function App() {
//   const [students, setStudents] = useState([]);
//   const [editStudent, setEditStudent] = useState(null);

//   return (
//     <>
//       <h2>Student Management System</h2>

//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route
//           path="/add"
//           element={
//             <AddStudent
//               students={students}
//               setStudents={setStudents}
//               editStudent={editStudent}
//               setEditStudent={setEditStudent}
//             />
//           }
//         />

//         <Route
//           path="/view"
//           element={
//             <ViewStudents
//               students={students}
//               setStudents={setStudents}
//               setEditStudent={setEditStudent}
//             />
//           }
//         />
//       </Routes>
//     </>
//   );
// }

// export default App;


import { useState, useEffect } from "react";

function AddStudent({
  students,
  setStudents,
  editStudent,
  setEditStudent,
}) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
  });

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value,
    });
  };

  const saveStudent = () => {
    if (
      student.name === "" ||
      student.email === "" ||
      student.course === "" ||
      student.phone === ""
    ) {
      alert("Please Fill All Fields");
      return;
    }

    if (editStudent) {
      const updatedStudents = students.map((s) =>
        s.email === editStudent.email ? student : s
      );

      setStudents(updatedStudents);
      setEditStudent(null);

      alert("Student Updated Successfully");
    } else {
      setStudents([...students, student]);

      alert("Student Added Successfully");
    }

    setStudent({
      name: "",
      email: "",
      course: "",
      phone: "",
    });
  };

  return (
    <div className="form">
      <h1>{editStudent ? "Update Student" : "Add Student"}</h1>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={student.course}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        value={student.phone}
        onChange={handleChange}
      />

      <br />
      <br />

      <button onClick={saveStudent}>
        {editStudent ? "Update Student" : "Add Student"}
      </button>
    </div>
  );
}

export default AddStudent;