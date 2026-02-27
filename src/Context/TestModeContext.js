import { createContext, useContext, useState } from "react";

const TestModeContext = createContext();

export const TestModeContextProvider = ({ children }) => {
  const [testTime, setTestTime] = useState(15);
  const [testMode, setTestMode] = useState("time"); // time, words, zen
  const [testWords, setTestWords] = useState(25); // for word count mode
  const [suddenDeath, setSuddenDeath] = useState(false);

  const values = {
    testTime,
    setTestTime,
    testMode,
    setTestMode,
    testWords,
    setTestWords,
    suddenDeath,
    setSuddenDeath
  };

  return (
    <TestModeContext.Provider value={values}>
      {children}
    </TestModeContext.Provider>
  );
};

export const useTestMode = () => useContext(TestModeContext);
