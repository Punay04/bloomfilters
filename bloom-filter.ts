export class BloomFilter {
  private arr: Uint8Array;
  private numHashes: number;

  constructor(size: number, numHashes = 3) {
    this.arr = new Uint8Array(size);
    this.numHashes = numHashes;
  }

  private hash1(str: string): number {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = Math.imul(hash, 33) ^ str.charCodeAt(i);
    }
    return Math.abs(hash);
  }

  private hash2(str: string): number {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return Math.abs(hash);
  }

  insert(str: string): void {
    const h1 = this.hash1(str);
    const h2 = this.hash2(str);
    for (let i = 0; i < this.numHashes; i++) {
      this.arr[(h1 + i * h2) % this.arr.length] = 1;
    }
  }

  isPresent(str: string): boolean {
    const h1 = this.hash1(str);
    const h2 = this.hash2(str);
    for (let i = 0; i < this.numHashes; i++) {
      if (this.arr[(h1 + i * h2) % this.arr.length] === 0) return false;
    }
    return true;
  }
}