import { type FC, memo, useCallback, useState, useTransition } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button, type ButtonProps } from "primereact/button";
import { Message } from 'primereact/message';
import { InputText } from "primereact/inputtext";


const ReactTutorial: FC = () => {
  const products = [
    { product: "Product 1", price: 10 },
    { product: "Product 2", price: 20 },
    { product: "Product 3", price: 30 },
  ];

  const columnFields = Object.keys(products[0]);

  const columns = columnFields.map((product) => (
    <Column field={product} header={
      String(product).charAt(0).toUpperCase() + String(product).slice(1)
    } />
  ));

  const [buttonLabel, setButtonLabel] = useState("Show Message");
  const [pressCounter, setPressCounter] = useState(0);
  const [showButtonPressedMessage, setShowButtonPressedMessage] = useState(false);

  const [thisPageFirstHtmlCodeLines, setThisPageFirstHtmlCodeLines] = useState("");

  const unitPrice = 9000;
  const [totalPrice, setTotalPrice] = useState(unitPrice);
  const [factor, setFactor] = useState(1);
  const [isPending, startTransition] = useTransition();

  function handleButtonClick() {
    setPressCounter(pressCounter + 1);
    setShowButtonPressedMessage(!showButtonPressedMessage);
    setButtonLabel(showButtonPressedMessage ? "Show Message" : "Hide Message");
  }

  const handleGetThisPageFirstHtmlCodeLines = useCallback(() => {
    fetch("http://localhost:5173/")
      .then((response) => response.text())
      .then((data) => setThisPageFirstHtmlCodeLines(data.slice(0, 100)))
      .catch((error) => console.error("Error fetching Google:", error));
  }, []);
  
  return (
    <>
      <section id="element-react-tutorial" className="element">
        <h1>React Tutorial</h1>
        <h2>Iterative Components</h2>
        <DataTable value={products} tableStyle={{ maxWidth: '50rem' }}>
          {columns}
        </DataTable>
        <br />
        <h2>Responding to Events & States Hook</h2>
        <Button label={buttonLabel} onClick={handleButtonClick} />
        <br />
        { showButtonPressedMessage && <><Message severity="info" text={"You pressed the button " + pressCounter + " times !"} /><br /></> }
        <h2>Effect Hook</h2>
        Should be used only for connecting to external systems.
        <br />
        We have here a structured solution with tanstack, jotai & axios.
        <br />
        tanstack, jotai & axios are a definitionless alternative to gRPC/protobuf.
        <br />
        <br />
        <h2>Callback Hook & Memo Hooks</h2>
        Callbacks skip rerendering of components.
        <br />
        Only when the dependencies change the function is rerendered.
        <br />
        <br />
        <MemorizedGetThisPageCodeButton label={"Get This Page First HTML Code Lines"} onClick={handleGetThisPageFirstHtmlCodeLines} />
        <br />
        This Page First HTML Code Lines: {thisPageFirstHtmlCodeLines}
        <br />
        The button is memorized, so it will not rerender when the state of the component changes,
        but only when the dependencies of the callback change.
        <br />
        <br />
        <h2>Transition Hooks</h2>
        Allows you to rerender a component partially in the background.
        <br />
        <br />
        <Button label={"Set Quantity"} onClick={() => startTransition(async () => {
          await new Promise(resolve => setTimeout(resolve, 5000));
          setTotalPrice(factor * unitPrice);
        })} />
        <br />
        Unit Price: {unitPrice} €
        <br />
        {isPending ? <span>Updating Total Price...</span> : <>Total Price: {totalPrice} €<br /></>}
        <br />
        <InputText value={String(factor)} onChange={(e) => {
          setFactor(Number(e.target.value));
         }} />
        <br />
        <br />
      </section>
    </>
  );
};

export default ReactTutorial;

const MemorizedGetThisPageCodeButton = memo(
  function MemorizedGetThisPageCodeButton(props: ButtonProps) {
    return <Button {...props} />;
  }
);
