function Hobbies(props) {
  return (
    <div>
      <h2>My Hobbies</h2>
      <ul className="hobby-list">
        {props.hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

export default Hobbies;