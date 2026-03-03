import PersonalBio from "./components/PersonalBio";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import Hobbies from "./components/Hobbies";

function App() {
  const myHobbies = ["Reading", "Coding", "Music", "Travel"];

  return (
    <div>
      <PersonalBio 
        name="Honey"
        age="22"
        bio="I am learning React and building mini projects."
      />

      <Greeting name="Honey" />

      <Counter />

      <Hobbies hobbies={myHobbies} />
    </div>
  );
}

export default App;