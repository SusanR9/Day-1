function Greeting(props) {
  return (
    <div style={{ backgroundColor: "lightblue", padding: "20px" }}>
      <h2>Hello, {props.name}!</h2>
    </div>
  );
}

export default Greeting;