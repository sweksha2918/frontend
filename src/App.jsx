import Navbar from "./Navbar";
import Signup from "./Signup";
import UserCard from "./UserCard";

function App() {
  return (
    <div>
      <Navbar />
      <Signup />

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>User Cards</h2>
      
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "10px" }}>
        <UserCard name="Sweksha Dixit" email="sweksha@example.com" />
        <UserCard name="John Doe" email="john@example.com" />
        <UserCard name="Alice Smith" email="alice@example.com" />
      </div>
    </div>
  );
}

export default App;

