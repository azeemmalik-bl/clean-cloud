import { Routes, Route } from "react-router-dom";
import BookNow from "./pages/BookNow";


function App() {
  return (
    <Routes>
      <Route path="/" index="true" element={<BookNow />} />
    </Routes>
  );
}

export default App;
