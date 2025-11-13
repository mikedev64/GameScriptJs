/* eslint-disable no-console */
import type { ITraceModule_PropertieMetadataContent } from "./types";

export function sendToConsole({ message, trace }: ITraceModule_PropertieMetadataContent): void {
        const format_message = `${message}${trace ? `\nTrace: ${trace}` : ''}`;
        console.log(format_message);
}