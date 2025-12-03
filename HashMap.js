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

    has(key) {
        // takes a key and returns whether the key is in the hash map
        const bucket = this.hash(key);
        for (const entry of bucket) {
            if (entry.key === key) {
                return true;
            }
        }
        return false;
    }

    get(key) {
        // takes one argument as a key and returns the value that is assigned to this key. If a key is not found, return null
        const bucket = this.hash(key);
        for (const entry of bucket) {
            if (entry.key === key) {
                return entry.value;
            }
        }
        return null;
    }

    set(key, value) {
        // takes key and value arguments and puts the {key, value} pair in a bucket, if key already exists will only update the value
        const bucket = this.hash(key);
        if (this.has(key)) {
            for (const entry of bucket) {
                if (entry.key === key) {
                    entry.value = value;
                    return;
                }
            }
        }
        bucket.push({key, value});
    }
}