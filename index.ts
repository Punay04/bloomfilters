import { BloomFilter } from "./bloom-filter";

const bloomFilter = new BloomFilter(8);

bloomFilter.insert("apple")
bloomFilter.insert("banana")
bloomFilter.insert("orange")

console.log(bloomFilter.isPresent("banana"));
