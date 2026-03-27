import {
    useLoadCustomHelloWorld,
    useBinarySearch,
    useBFS,
    useDFS,
} from "./mutations";
import { useLoadHelloWorld } from "./queries";

import type {
    HelloRequest,
    HelloResponse,
    SearchInSortedArrayRequest,
    SearchInSortedArrayResponse,
    SearchInGraphRequest,
    SearchInGraphResponse,
} from "./types";
import type { EApiPath } from "./apiPath";

export {
    useLoadCustomHelloWorld,
    useBinarySearch,
    useBFS,
    useDFS,
    useLoadHelloWorld
};

export type {
    EApiPath,
    HelloRequest,
    HelloResponse,
    SearchInSortedArrayRequest,
    SearchInSortedArrayResponse,
    SearchInGraphRequest,
    SearchInGraphResponse,
};

