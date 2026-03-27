import { useEffect, useState, type FC } from "react";
import { InputText } from 'primereact/inputtext';

import { useBinarySearch, useBFS, useDFS } from "../../api";
import { graphToString, numberArrayShuffle, numberArrayToString, numberArrayBubbleSort, numberArrayQuickSort, numberArrayMergeSort, stringArrayToString } from "../../utils";


const SortSearchAlgorithms: FC = () => {
  const [initialArray] = useState([1001, 1003, 1005, 1118, 1201, 1230, 1992, 1999]);
  const [shuffledArray, setShuffledArray] = useState<number[]>();
  const [array, setArray] = useState<number[]>();
  const [bubbleSortWalk, setBubbleSortWalk] = useState<string[]>();
  const [quickSortWalk, setQuickSortWalk] = useState<string[]>();
  const [mergeSortWalk, setMergeSortWalk] = useState<string[]>();

  const [arrayTarget, setArrayTarget] = useState(1992);

  // bfs(e) is long and dfs(e) is short.
  // dfs(d) is long and bfs(d) is short.
  const [graph] = useState({
    a: ["b", "d", "f", "g", "h"],
    b: ["e"],
    c: ["e"],
    d: ["e", "f", "g"],
    e: ["f"],
    f: ["g"],
    g: ["h"],
    h: ["i"],
    i: ["a"],
  });
  const [bfsTarget, setBfsTarget] = useState("d");
  const [dfsTarget, setDfsTarget] = useState("e");

  const {
    mutate: binarySearch,
    data: binarySearchResult,
    isSuccess: isBinarySearchSuccess,
    isError: isBinarySearchError,
  } = useBinarySearch();

  const {
    mutate: bfs,
    data: bfsResult,
    isSuccess: isBFSSuccess,
    isError: isBFSError,
  } = useBFS();

  const {
    mutate: dfs,
    data: dfsResult,
    isSuccess: isDFSSuccess,
    isError: isDFSError,
  } = useDFS();

  useEffect(() => {
    setShuffledArray(numberArrayShuffle(initialArray));
  }, [initialArray]);

  useEffect(() => {
    if (shuffledArray) {
      const { result: resultBubbleSort, walk: walkBubbleSort } = numberArrayBubbleSort(shuffledArray);
      const { walk: walkQuickSort } = numberArrayQuickSort(shuffledArray);
      const { walk: walkMergeSort } = numberArrayMergeSort(shuffledArray);
      setBubbleSortWalk(walkBubbleSort);
      setQuickSortWalk(walkQuickSort);
      setMergeSortWalk(walkMergeSort);
      setArray(resultBubbleSort);
    }
  }, [shuffledArray]);

  useEffect(() => {
    if (array) {
      binarySearch({ array, target: arrayTarget });
    }
  }, [binarySearch, array, arrayTarget]);

  useEffect(() => {
    bfs({ graph, target: bfsTarget });
  }, [bfs, graph, bfsTarget]);

  useEffect(() => {
    dfs({ graph, target: dfsTarget });
  }, [dfs, graph, dfsTarget]);

  return (
    <>
      <section id="element-search-algorithms" className="element">
        <h1>Sort & Search Algorithms</h1>
        <h2>Bubble Sort</h2>
        The shuffled array
        <br />
        {numberArrayToString(shuffledArray)}
        <br />
        sorted with bubble sort is
        <br />
        {numberArrayToString(array)}
        <br />
        and the walk is
        <br />
        <div id="text-block">
          {stringArrayToString(bubbleSortWalk, "\n")}
        </div>
        <br />
        <h2>Quick Sort</h2>
        For the shuffled array
        <br />
        {numberArrayToString(shuffledArray)}
        <br />
        the walk with Quick Sort is
        <br />
        <div id="text-block">
          {stringArrayToString(quickSortWalk, "\n")}
        </div>
        <br />
        <h2>Merge Sort</h2>
        For the shuffled array
        <br />
        {numberArrayToString(shuffledArray)}
        <br />
        the walk with Merge Sort is
        <br />
        <div id="text-block">
          {stringArrayToString(mergeSortWalk, "\n")}
        </div>
        <br />
        <br />
        <h2>Binary Search</h2>
        The binary walk for
        <br />
        <InputText
          value={String(arrayTarget)}
          onChange={(e) => setArrayTarget(Number(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && array) {
              binarySearch({ array, target: Number(e.currentTarget.value) });
            }
          }}
        />
        <br/>
        in sorted array
        <br/>
        <div id="text-block">
          {numberArrayToString(array)}
        </div>
        <br/>
        is<br/>
        <div id="text-block">
          {isBinarySearchSuccess ? numberArrayToString(binarySearchResult?.walk) : isBinarySearchError ? "An error occurred while performing binary search" : "Performing binary search..."}
        </div>
        <br/><br/>
        <h2>Breadth First Search</h2>
        The BFS walk for
        <br/>
        <InputText
          value={bfsTarget}
          onChange={(e) => setBfsTarget(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              bfs({ graph, target: e.currentTarget.value });
            }
          }}
        />
        <br/>
        in graph
        <br/>
        <div id="text-block">
          {graphToString(graph)}
        </div>
        <br/>
        is
        <br/>
        <div id="text-block">
          {isBFSSuccess ? stringArrayToString(bfsResult?.walk) : isBFSError ? "An error occurred while performing BFS" : "Performing BFS..."}
        </div>
        <br/><br/>
        <h2>Depth First Search</h2>
        The DFS walk for
        <br/>
        <InputText
          value={dfsTarget}
          onChange={(e) => setDfsTarget(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              dfs({ graph, target: e.currentTarget.value });
            }
          }}
        />
        <br/>
        in graph
        <br/>
        <div id="text-block">
          {graphToString(graph)}
        </div>
        <br/>
        is<br/>
        <div id="text-block">
          {isDFSSuccess ? stringArrayToString(dfsResult?.walk) : isDFSError ? "An error occurred while performing DFS" : "Performing DFS..."}
        </div>
      </section>
    </>
  );
};

export default SortSearchAlgorithms;

