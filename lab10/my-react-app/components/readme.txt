 return {
    /*(<div className="app-container">
      {students_objects.map((student, index) => (
        <div className="card" key={index}>
          <Greetings name={student.name} />
          <Greetings name={student.rollno} />
          <Greetings name={student.class} />
        </div>
      ))}
    </div>
  );*/
  
}


function App() {
  const students=["Rabiya","Sadaf","Hiba"];
  const list=[]
  for(const object of students){
    list.push(<Greetings name={object}></Greetings>)
  }
  return   <>
  {list}
  </>
}

*/




const students_objects = [
    {
      name: 'Rabiya',
      rollno: "2305027",
      class: "TYBCA-A"
    },
    {
      name: 'Sadaf',
      rollno: "2305034",
      class: "TYBCA-A"
    },
    {
      name: 'Hiba',
      rollno: "2305018",
      class: "TYBCA-A"
    }
  ];