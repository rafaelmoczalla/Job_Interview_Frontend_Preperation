import { type FC } from "react";


const ProjectEulerChallenges: FC = () => {
  return (
    <>
      <section id="element-project-euler-challenges" className="element">
        <h1>Project Euler</h1>
        <h2>Problem Zero</h2>
        Among the first 758 thousand square numbers, the sum of all the odd squares is {oddSquaresSum(758)}.
      </section>
    </>
  );
};

export default ProjectEulerChallenges;

function oddSquaresSum(n: number) {
  let sum = 0;

  for (let i = 1; i * i <= n; i += 2) {
    sum += i * i;
  }

  return sum;
}

