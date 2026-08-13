import React, { useState } from "react";
import { numberToWords } from "./numberToWordsUtil";

const NumberToWords: React.FC = () => {
  const [amount, setAmount] = useState<string>("");

  const wordsEN = numberToWords(amount, "en");
  const wordsNP = numberToWords(amount, "np");

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <p><b>English:</b> {wordsEN}</p>
      <p><b>Nepali:</b> {wordsNP}</p>
    </div>
  );
};

export default NumberToWords;