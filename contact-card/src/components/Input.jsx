import React, { useState } from "react";

const Input = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [allUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    setAllUsers([...allUsers, { name, email, phone }]);

    setName("");
    setEmail("");
    setPhone("");
  };

  return (
    <div className="input-div">
      {/* FORM */}
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          maxLength={10}
          inputMode="numeric"
          pattern="[0-9]*"
          required
        />

        <button type="submit">Submit</button>
      </form>

      {/* USERS LIST */}
      <div className="users-list">
  {allUsers.map((elem, index) => (
    <div className="user-card" key={index}>

      <div className="user-field">
        <span className="label">Name</span>
        <span className="value">{elem.name}</span>
      </div>

      <div className="user-field">
        <span className="label">Email</span>
        <span className="value">{elem.email}</span>
      </div>

      <div className="user-field">
        <span className="label">Ph. No</span>
        <span className="value">{elem.phone}</span>
      </div>

    </div>
  ))}
</div>

    </div>
  );
};

export default Input;
