/* eslint-disable no-console */
import type { ITrace } from "../../types";

export default function TraceToNavigatorConsole({ message, caller, type }: ITrace): void {
        console[type](`${caller} - ${message}`);
}