import React, { useState, useEffect } from "react";
import "./App.scss";

const App = () => {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    age: "",
    job: "",
  });

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fname || !form.lname) return;
    const newUser = {
      id: Date.now(),
      ...form,
    };
    setUsers((prev) => [...prev, newUser]);
    setForm({ fname: "", lname: "", age: "", job: "" });
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleSeeMore = (user) => {
    document.body.style.overflow = "hidden";
    setSelectedUser(user);
  };

  const closeModal = () => {
    document.body.style.overflow = "auto";
    setSelectedUser(null);
  };

  return (
    <div className="app">
      <section className="sidebar">
        <form className="sidebar-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fname"
            placeholder="Enter your name"
            value={form.fname}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lname"
            placeholder="Enter your lastname"
            value={form.lname}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Enter your age"
            value={form.age}
            onChange={handleChange}
          />
          <input
            type="text"
            name="job"
            placeholder="Enter your job"
            value={form.job}
            onChange={handleChange}
          />
          <button type="submit" disabled={!form.fname || !form.lname}>
            Submit
          </button>
        </form>
      </section>

      <section className="profiles">
        <div className="profiles-wrapper">
          {users.length ? (
            users.map((user) => (
              <div className="profiles-card" key={user.id}>
                <div className="profiles-card__circles">
                  {user.fname ? user.fname[0] : "?"}
                </div>
                <h3>
                  {user.fname} {user.lname}
                </h3>
                <p>Age: {user.age}</p>
                <p>Job: {user.job}</p>
                <button onClick={() => handleSeeMore(user)}>See more</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </div>
            ))
          ) : (
            <p>Users notfound</p>
          )}
        </div>
      </section>

      {selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal">
            <h2>
              {selectedUser.fname} {selectedUser.lname}
            </h2>
            <p>Age: {selectedUser.age}</p>
            <p>Job: {selectedUser.job}</p>
            <p className="lorem">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Architecto cumque non minima ipsam perferendis minus quasi
              officiis distinctio autem eveniet voluptate corporis, sint beatae
              magnam atque ipsum necessitatibus quas dolorem placeat aperiam rem
              aut esse laboriosam quis? Dicta, magnam, repellendus soluta quos
              debitis distinctio, quibusdam laudantium nemo minima dolores ea.
            </p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
