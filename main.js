import { HashMap } from "./HashMap.js";

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

// console.log(test.entries());
// console.log(test.keys());
// console.log(test.values());

// console.log(`apple in test? ${test.has("apple")}`);
// console.log(`value of apple: ${test.get("apple")}`);
// console.log(`Number of items in test: ${test.length}`);

// console.log(`clearing hashmap...`);
// test.clear();
// console.log(`apple in test? ${test.has("apple")}`);

// test.set('apple', 'green');
// console.log(`value of apple: ${test.get("apple")}`);
// console.log(`Number of items in test: ${test.length}`);
// console.log(`Number of buckets in test: ${test.capacity}`);

// test.set('moon', 'silver');
// console.log(test.entries());
// console.log(`Number of items in test: ${test.length}`);
// console.log(`Number of buckets in test: ${test.capacity}`);

// console.log(test.keys().map(key => test.hash(key)));

// test.set('moon', 'silver');
// console.log(test.entries());
// console.log(`Number of items in test: ${test.length}`);
// console.log(`value of banana: ${test.get("banana")}`);
// console.log(`lion in test? ${test.has("lion")}`);
// console.log("removing 'ice cream'...");
// test.remove("ice cream");
// console.log(`'ice cream' in test? ${test.has("ice cream")}`);
// console.log(`Number of items in test: ${test.length}`);
// console.log(`All keys in test: ${test.keys()}`);
// console.log(`All values in test: ${test.values()}`);
// console.log(test.entries());

// console.log("clearing HashMap...");
// test.clear();
// console.log(`All keys in test: ${test.keys()}`);
// console.log(`All values in test: ${test.values()}`);
// console.log(test.entries());