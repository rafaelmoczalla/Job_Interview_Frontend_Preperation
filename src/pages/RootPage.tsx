import {
  AocChallenges,
  HelloWorld,
  MustHaveCodingPatterns,
  ProjectEulerChallenges,
  ReactTutorial,
  SortSearchAlgorithms,
} from '../components'


function RootPage() {
  return (
    <>
      <section id="header">
        <div id="left-header">
          <HelloWorld />
        </div>
        <div id="right-header">
          <p>Rafael Moczalla</p>
          <p>Fredersdorfer Str. 26</p>
          <p>DE-10243 Berlin</p>
        </div>
      </section>

      <ReactTutorial />
      <SortSearchAlgorithms />
      <AocChallenges />
      <ProjectEulerChallenges />
      <MustHaveCodingPatterns />

      <section id="footer"></section>
    </>
  )
}

export default RootPage

