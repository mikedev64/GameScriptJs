import type ComponentModule from "../components";

import RegistryComponentModule from "../components/registry";
import NetworkModule from "../network";
import RenderModule from "../render";
import TimeModule from "../time";
import TraceConsoleModule from "../trace";

import { sendToConsole } from "../trace/console";

Render = RenderModule.getInstance();
Time = TimeModule.getInstance();
Network = NetworkModule.getInstance();
Registry = RegistryComponentModule.getInstance();
TraceConsole = TraceConsoleModule.getInstance();

TraceConsole.attachEvent(sendToConsole)

defineGameComponent = function (name: string, component: typeof ComponentModule): void {
        Registry.setComponent(name, component);
}