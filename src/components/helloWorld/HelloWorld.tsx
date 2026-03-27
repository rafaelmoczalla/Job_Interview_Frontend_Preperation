import { useEffect, type FC } from "react";

import {
  useLoadHelloWorld,
  useLoadCustomHelloWorld,
} from "../../api";


const HelloWorld: FC = () => {
  const loadHelloWorld = useLoadHelloWorld();
  const {
    mutate: loadCustomHelloWorld,
    data: customHelloWorld,
    isSuccess: isCustomHelloWorldSuccess,
    isError: isCustomHelloWorldError,
  } = useLoadCustomHelloWorld();

  useEffect(() => {
    loadCustomHelloWorld({ user: "Helsing" });
  }, [loadCustomHelloWorld]);

  return (
    <>
      <p>
        {loadHelloWorld.isError ? "An error occurred while loading hello world" : loadHelloWorld.isLoading ? "Loading hello world..." : loadHelloWorld.data?.message}
      </p>
      <p>
        {isCustomHelloWorldSuccess ? customHelloWorld?.message : isCustomHelloWorldError ? "An error occurred while loading custom hello world" : "Loading custom hello world..."}
      </p>
    </>
  );
};

export default HelloWorld;

