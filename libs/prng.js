// From http://www.redblobgames.com/
// Copyright 2017 Red Blob Games <redblobgames@gmail.com>
// License: Apache v2.0 <http://www.apache.org/licenses/LICENSE-2.0.html>

/* 32-bit LCG random number function -- see http://www.firstpr.com.au/dsp/rand31/
 * for a great discussion of optimizations, none of which I need here
 *
 *    - Start with a seed
 *    - Each step, mutate seed
 *    - 0 < seed < wrap
 *    - to get integer random 0 <= x < N, use mod N
 *    - to get float random 0.0 <= x < 1.0, divide by range (wrap-1)
 *
 * This code is very simple, and the sequence of random numbers is reasonable
 * for a given seed, but the sequences for related seeds are related.
 */

// TODO: see https://github.com/nquinlan/better-random-numbers-for-javascript-mirror#license

function makeRand(seed) {
    const multiplier = 47271; /* should be 48271?? https://en.wikipedia.org/wiki/Lehmer_random_number_generator */
    const wrap = 0x7FFFFFFF;
    seed = seed % wrap;
    if (typeof seed != 'number' || !(seed > 0)) throw "check seed to makeRandInt";
    return function() {
        seed = seed * multiplier % wrap;
        return seed;
    };
}
    
function makeRandInt(seed) {
    let generator = makeRand(seed);
    return (N) => generator() % N;
}

function makeRandFloat(seed) {
    const wrap = 0x7FFFFFFF;
    let generator = makeRand(seed);
    return () => (generator() - 1.0) / (wrap - 1.0);
}
