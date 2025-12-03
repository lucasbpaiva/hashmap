# Hash Map

## Data Structures Practice: JavaScript Hash Map
This project is a custom implementation of a Hash Map (or Hash Table) built entirely in JavaScript.

I built this Hash Map from scratch to deeply understand how this fundamental data structure works under the hood. It’s an essential concept for technical interviews and a core building block for many everyday programming tasks.

## Features Implemented
This basic Hash Map implementation includes the core functionality necessary to understand the data structure:

* `hash(key)`: Converts a given key (string) into a numerical index for array storage.

* `set(key, value)`: Stores a key-value pair in the map. Handles collisions by chaining (e.g., storing multiple entries at the same index).

* `get(key)`: Retrieves the value associated with a given key.

* `has(key)`: Checks if a key exists in the map, returning true or false.

* `remove(key)`: Deletes the key-value pair from the map.

* `length`: Property containing the total number of stored key-value pairs.

* `keys()`: Returns an array containing all the keys in the map.

* `values()`: Returns an array containing all the values in the map.

* `entries()`: Returns an array containing all the key-value pairs ([[key1, value1], [key2, value2], ... ]).