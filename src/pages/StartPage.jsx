import { firstClue } from "../config/hunt.config";

function StartPage() {
  return (
    <div>
      <h1>Hunt Started</h1>
      <p>{firstClue}</p>
    </div>
  );
}

export default StartPage;
