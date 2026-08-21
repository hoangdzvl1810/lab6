import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Container } from "react-bootstrap";
import Login from "./component/Login";
import Question from "./component/Question";
import Subjects from "./component/Subjects";
function App() {
  return (
    <BrowserRouter>
      <Container>
        <Routes>
            <Route path="/login" element= {<Login/>}></Route>
            <Route path="/subjects" element= {<Subjects/>}></Route>
            <Route path="/question/:id" element= {<Question/>}></Route>


        </Routes>
      </Container>
    </BrowserRouter>
  );
}
export default App;
