import React from "react";
import Header from "./components/header";
import Booklist from "./components/Booklist";
import ContactCard from "./components/contactCard";

function App() {
  return (
    <div>
      <Header />
      <Booklist />

      <ul>
        <ContactCard
          name="Amaka Jessica"
          job="Electrical Engineer"
          email="amaka.jessica@gmail.com"
        />

        <ContactCard
          name="John Steve"
          job="Software Engineer"
          email="john.steve@gmail.com"
        />
      </ul>
    </div>
  );
}

export default App;
