import React, { useState } from "react";

function UseStateObjectBirthdayReminder() {
  const [formData, setFormData] = useState({
    sname: "",
    sdob: "",
  });

  const [students, setStudents] = useState([]);

  const [messages, setMessages] = useState([]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function addStudent() {
    if (formData.sname === "" || formData.sdob === "") {
      alert("Please enter all fields");
      return;
    }

    setStudents((prev) => [
      ...prev,
      { id: prev.length + 1, name: formData.sname, dob: formData.sdob },
    ]);

    // Clear form
    setFormData({ sname: "", sdob: "" });

    alert("Student Added Successfully");
  }

  function checkBirthday() {
    const today = new Date();
    const tMonth = today.getMonth() + 1;
    const tDay = today.getDate();

    const birthdayMessages = [];

    students.forEach((stu) => {
      const dob = new Date(stu.dob);
      if (dob.getDate() === tDay && dob.getMonth() + 1 === tMonth) {
        birthdayMessages.push(`🎉 Today is ${stu.name}'s Birthday!`);
      }
    });

    if (birthdayMessages.length === 0)
      birthdayMessages.push("No birthdays today");

    setMessages(birthdayMessages);
  }

  return (
    <>
      <div className="container">
        <div className="card mt-4">
          <div className="card-body">
            <div className="card-title fs-4 fw-bold">Student Birthday Reminder</div>

            <form>
              <div className="form-group mb-3">
                <label htmlFor="sname" className="form-label fw-bold">Student Name</label>
                <input
                  type="text"
                  name="sname"
                  id="sname"
                  className="form-control"
                  placeholder="Enter Student Name"
                  value={formData.sname}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="sdob" className="form-label fw-bold">Date of Birth</label>
                <input
                  type="date"
                  name="sdob"
                  id="sdob"
                  className="form-control"
                  value={formData.sdob}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group m-3">
                <button
                  type="button"
                  className="btn btn-success me-3"
                  onClick={addStudent}
                >
                  Add Student
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={checkBirthday}
                >
                  Check Birthdays
                </button>
              </div>
            </form>

            <hr />

            <h4>Students List:</h4>
            <ul>
              {students.map((stu) => (
                <li key={stu.id}>
                  {stu.name} — {stu.dob}
                </li>
              ))}
            </ul>

            <h4>Notifications:</h4>
            {messages.map((msg, index) => (
              <p key={index} style={{ fontWeight: "bold", color: "green" }}>
                {msg}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default UseStateObjectBirthdayReminder;
