import React, { createRef, useEffect, useMemo, useRef, useState } from "react";
import { generate } from "random-words";
import UpperMenu from "./UpperMenu";
import { useTestMode } from "../Context/TestModeContext";
import Stats from "./Stats";

const TypingBox = () => {
  const inputRef = useRef(null);
  const { 
    testTime, testMode, testWords, 
    suddenDeath 
  } = useTestMode();

  const [countDown, setCountDown] = useState(testTime);
  const [intervalId, setIntervalId] = useState(null);
  const [testStart, setTestStart] = useState(false);
  const [testEnd, setTestEnd] = useState(false);
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [missedChars, setMissedChars] = useState(0);
  const [extraChars, setExtraChars] = useState(0);
  const [correctWords, setCorrectWords] = useState(0);
  const [mistakes, setMistakes] = useState({}); 
  
  const [wordsArray, setWordsArray] = useState(() => {
    return generate(testMode === 'words' ? testWords : 50);
  });

  const [currWordIndex, setCurrWordIndex] = useState(0);
  const [currCharIndex, setCurrCharIndex] = useState(0);
  const [graphData, setGraphData] = useState([]);

  const wordsSpanRef = useMemo(() => {
    return Array(wordsArray.length)
      .fill(0)
      .map(() => createRef(null));
  }, [wordsArray]);

  const startTimer = () => {
    if (testMode === 'zen') return;

    let id = setInterval(timer, 1000);
    setIntervalId(id);

    function timer() {
      setCountDown((prevCount) => {
        setCorrectChars((cChars) => {
          setGraphData((gData) => {
            const timePassed = testTime - prevCount + 1;
            return [
              ...gData,
              [
                timePassed,
                cChars / 5 / (timePassed / 60),
              ],
            ];
          });
          return cChars;
        });

        if (prevCount === 1) {
          setTestEnd(true);
          clearInterval(id);
          return 0;
        }
        return prevCount - 1;
      });
    }
  };

  const resetTest = () => {
    clearInterval(intervalId);
    setCountDown(testTime);
    setCurrWordIndex(0);
    setCurrCharIndex(0);
    setTestStart(false);
    setTestEnd(false);
    setCorrectChars(0);
    setIncorrectChars(0);
    setMissedChars(0);
    setExtraChars(0);
    setCorrectWords(0);
    setMistakes({});
    setGraphData([]);

    setWordsArray(generate(testMode === 'words' ? testWords : 50));
    
    setTimeout(() => {
        if (wordsSpanRef[0]?.current) {
            resetWordsSpanRefClassname();
            focusInput();
        }
    }, 0);
  };

  const resetWordsSpanRefClassname = () => {
    wordsSpanRef.forEach((ref) => {
      if (ref.current) {
        Array.from(ref.current.childNodes).forEach((j) => {
          j.className = "";
        });
      }
    });
    if (wordsSpanRef[0]?.current?.childNodes[0]) {
        wordsSpanRef[0].current.childNodes[0].className = "current";
    }
  };

  const handleUserInput = (event) => {
    if (!testStart) {
      startTimer();
      setTestStart(true);
    }
    
    if (wordsSpanRef[currWordIndex]?.current) {
      const allCurrChars = wordsSpanRef[currWordIndex].current.childNodes;

      if (event.keyCode === 32) {
        let correctCharsInWord = wordsSpanRef[currWordIndex].current.querySelectorAll(".correct");
        if (correctCharsInWord.length === allCurrChars.length) {
          setCorrectWords((prev) => prev + 1);
        }

        if (testMode === 'words' && currWordIndex + 1 === testWords) {
            setTestEnd(true);
            return;
        }

        if (allCurrChars.length <= currCharIndex) {
          allCurrChars[currCharIndex - 1].classList.remove("current-right");
        } else {
          setMissedChars((prev) => prev + (allCurrChars.length - currCharIndex));
          allCurrChars[currCharIndex].classList.remove("current");
        }

        if (wordsSpanRef[currWordIndex + 1]?.current) {
            wordsSpanRef[currWordIndex + 1].current.childNodes[0].className = "current";
            setCurrWordIndex((prev) => prev + 1);
            setCurrCharIndex(0);
        } else {
            setTestEnd(true);
        }
        return;
      }

      if (event.keyCode === 8) {
        if (currCharIndex !== 0) {
          if (allCurrChars.length === currCharIndex) {
            if (allCurrChars[currCharIndex - 1].className.includes("extra")) {
              allCurrChars[currCharIndex - 1].remove();
              allCurrChars[currCharIndex - 2].className += " current-right";
            } else {
              allCurrChars[currCharIndex - 1].className = "current";
            }
            setCurrCharIndex((prev) => prev - 1);
            return;
          }
          allCurrChars[currCharIndex].className = "";
          allCurrChars[currCharIndex - 1].className = "current";
          setCurrCharIndex((prev) => prev - 1);
        }
        return;
      }

      if (currCharIndex === allCurrChars.length) {
        if (suddenDeath) { setTestEnd(true); return; }
        let newSpan = document.createElement("span");
        newSpan.innerText = event.key;
        newSpan.className = "incorrect current-right extra";
        allCurrChars[currCharIndex - 1].classList.remove("current-right");
        wordsSpanRef[currWordIndex].current.append(newSpan);
        setCurrCharIndex((prev) => prev + 1);
        setExtraChars((prev) => prev + 1);
        return;
      }

      if (event.key === allCurrChars[currCharIndex].innerText) {
        allCurrChars[currCharIndex].className = "correct";
        setCorrectChars((prev) => prev + 1);
      } else {
        if (suddenDeath) { setTestEnd(true); return; }
        
        const expectedKey = allCurrChars[currCharIndex].innerText.toLowerCase();
        if (/^[a-z]$/.test(expectedKey)) {
            setMistakes(prev => ({
                ...prev,
                [expectedKey]: (prev[expectedKey] || 0) + 1
            }));
        }

        allCurrChars[currCharIndex].className = "incorrect";
        setIncorrectChars((prev) => prev + 1);
      }

      if (currCharIndex + 1 === allCurrChars.length) {
        allCurrChars[currCharIndex].className += " current-right";
      } else {
        allCurrChars[currCharIndex + 1].className = "current";
      }

      setCurrCharIndex((prev) => prev + 1);
    }
  };

  const calculateWPM = () => {
    const timeSpent = testMode === 'zen' ? (testStart ? (countDown || 1) : 1) : testTime;
    return Math.round(correctChars / 5 / (timeSpent / 60));
  };

  const calculateAccuracy = () => {
    const totalTyped = correctChars + incorrectChars + extraChars;
    return totalTyped === 0 ? 0 : Math.round((correctChars / totalTyped) * 100);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    resetTest();
  }, [testTime, testMode, testWords]);

  useEffect(() => {
    focusInput();
  }, []);

  return (
    <div>
      {testEnd ? (
        <Stats
          wpm={calculateWPM()}
          accuracy={calculateAccuracy()}
          correctChars={correctChars}
          incorrectChars={incorrectChars}
          missedChars={missedChars}
          extraChars={extraChars}
          graphData={graphData}
          mistakes={mistakes}
        />
      ) : (
        <div>
          <UpperMenu
            className="upper-menu"
            countDown={countDown}
            reset={resetTest}
          />
          
          {testStart && (
              <div style={{ 
                  display: 'flex', 
                  gap: '2rem', 
                  justifyContent: 'center', 
                  marginBottom: '1rem',
                  opacity: 0.6,
                  fontSize: '1.2rem',
                  fontWeight: 900,
                  color: '#ff7b00'
              }}>
                   <span>{calculateWPM()} WPM</span>
                   <span>{calculateAccuracy()}% ACC</span>
              </div>
          )}

          <div className="type-box" onClick={focusInput} style={{ position: 'relative' }}>
            <div className="words">
              {wordsArray.map((word, index) => (
                <span key={index} className="word" ref={wordsSpanRef[index]}>
                  {word.split("").map((char, i) => (
                    <span key={i}>{char}</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      <input
        type="text"
        ref={inputRef}
        className="hidden-input"
        onKeyDown={handleUserInput}
        autoFocus
      />
    </div>
  );
};

export default TypingBox;
