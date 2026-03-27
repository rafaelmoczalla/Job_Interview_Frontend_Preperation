import { type FC } from "react";


const MustHaveCodingPatterns: FC = () => {
  const array = [1001, 1003, 1005, 1118, 1201, 1230, 1998, 1999];

  return (
    <>
      <section id="element-must-have-coding-patterns" className="element">
        <h1>Must Have Coding Patterns</h1>
        <h2>Iterate Over Arrays</h2>
        {iterateOverArray(array)}
        <br/><br/>
        <h2>Build Dictionary</h2>
        {buildDictionary(array)}
        <br/><br/>
        <h2>Recurse Through Data Structure</h2>
        {traverse(array)}
      </section>
    </>
  );
};

export default MustHaveCodingPatterns;

function iterateOverArray(array: number[]): string {
  const element = array[0];
  let result = `${element}`;

  for (let i = 1; i < array.length; i++) {
    const element = array[i];
    result += `, ${element}`;
  }

  return result.trim();
}

function buildDictionary(array: number[]): string {
  let result = "";
  const dictionary: Record<string, number> = {};

  for (const element of array) {
    dictionary['key_of_' + String(element)] = element;
  }

  for (const [key, value] of Object.entries(dictionary)) {
    result += `[${key}, ${value}], `;
  }

  return result.slice(0, -2);
}

function traverse(array: number[], left: number | undefined = undefined, right: number | undefined = undefined): string {
  let result = "";

  if (left === undefined) {
    left = 0;
  }

  if (right === undefined) {
    right = array.length - 1;
  }

  if (left === right) {
    return String(array[left]) + `, `;
  }

  const mid = Math.floor((left + right) / 2);

  result += traverse(array, left, mid);
  result += traverse(array, mid + 1, right);

  if (left === 0 && right === array.length - 1) {
    result = result.slice(0, -2);
  }

  return result;
}

