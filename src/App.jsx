import StudentCard from "./StudentCard";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Student ID Cards</h1>

      <div className="d-flex justify-content-center flex-wrap">
        <StudentCard 
          name="Ali" 
          course="React" 
          roll="101" 
        />

        <StudentCard 
          name="Sara" 
          course="jQuery" 
          roll="102" 
        />

        <StudentCard 
          name="Ahmed" 
          course="JavaScript" 
          roll="103" 
        />
      </div>
    </div>
  );
}

export default App;