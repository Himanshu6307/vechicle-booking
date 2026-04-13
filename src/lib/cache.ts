import NodeCache from "node-cache";

const myCache = new NodeCache({
  stdTTL: 120,      // default time (seconds)
  checkperiod: 120, // cleanup interval
});

export default myCache