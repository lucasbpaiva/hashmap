export class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = Array.from({ length: this.capacity }, () => []);
    }

    hash(key) {
        // takes a key and produces a hash code with it
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    bucket(key) {
        // takes a key and returns the bucket where the key is or should go to
        const index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        return this.buckets[index];
    }

    entry(key) {
        const bucket = this.bucket(key);
        for (const entry of bucket) {
            if (entry.key === key) {
                return entry;
            }
        }
        return null;
    }

    has(key) {
        // takes a key and returns whether the key is in the hash map
        const bucket = this.bucket(key);
        return this.entry(key) ? true : false;
    }

    get(key) {
        // takes one argument as a key and returns the value that is assigned to this key. If a key is not found, return null
        const bucket = this.bucket(key);
        const entry = this.entry(key);
        return entry ? entry.value : null;
    }

    set(key, value) {
        // takes key and value arguments and puts the {key, value} pair in a bucket, if key already exists will only update the value
        const entry = this.entry(key);
        if (entry) {
            entry.value = value;
            return;
        }

        const bucket = this.bucket(key);
        bucket.push({key, value});
    }

    remove(key) {
        // removes the entry with the key passed as argument and returns true if key in HashMap, returns false otherwise
        if (!this.has(key)) return false;

        const bucket = this.bucket(key);
        const entry = this.entry(key);
        const index = bucket.indexOf(entry);
        bucket.splice(index, 1);
        return true;
    }

    length() {
        // returns the number of stored keys in the hashmap
        let total = 0;
        for (const bucket of this.buckets) {
            total += bucket.length;
        }
        return total;
    }

    clear() {
        // removes all entries in the hash map
        this.buckets = Array.from({ length: this.capacity }, () => []);
    }

    keys() {
        // returns an array containing all the keys in the hash map
        return this.entries().map(entry => entry[0]);
    }

    values() {
        // returns an array containing all the values in the hash map
        return this.entries().map(entry => entry[1]);
    }

    entries() {
        // returns an array containing each key, value pair
        return this.buckets
        .flat()
        .map(obj => [obj.key, obj.value]);
    }
}