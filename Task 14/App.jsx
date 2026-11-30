import { useState } from 'react';

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    setSubmittedData({
      name: name,
      email: email,
      message: message
    });

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="container">

      <h1>Contact Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Message</label>
        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Submit</button>

      </form>

      {submittedData && (
        <div className="result">

          <h2>Submitted Details</h2>

          <p><strong>Name:</strong> {submittedData.name}</p>

          <p><strong>Email:</strong> {submittedData.email}</p>

          <p><strong>Message:</strong> {submittedData.message}</p>

        </div>
      )}

    </div>
  );
}

export default App;