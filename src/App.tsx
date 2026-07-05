import { useState } from "react";
import Alert from "./components/Alert";
import Buttons from "./components/Buttons";
import ListGroup from "./components/ListGroup";

function App() {
  const [alertVisible, setAlertVisible] = useState(false);
  let items = ["London", "Tokyo", "San Francisco", "Madrid", "Paris"];
  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
      {alertVisible && (
        <Alert onClick={() => setAlertVisible(false)}>Clicked</Alert>
      )}
      <Buttons color="primary" onClick={() => setAlertVisible(true)}>
        Press Me
      </Buttons>
    </div>
  );
}

export default App;
