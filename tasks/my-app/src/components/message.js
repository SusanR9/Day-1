function Message(props) {
  return (
    <div>
      <h3>Hello, {props.name} 👋</h3>
      <p>This is a reusable component using props.</p>
    </div>
  );
}

export default Message;