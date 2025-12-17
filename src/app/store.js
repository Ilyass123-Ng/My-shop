import { createStore } from "redux";
import reducers from "./../components/reducers";

export const store = createStore(reducers);