// Binary Search always works on sorted array
// two pointers used when sorted array + pair problem eg: sum of 2 numbers to target 10

// question 
[1,3,5,7,9]
target = 7
// What index will be returned?

[2,4,5,7,9]
target = 11
// What pair will be found?

// Q4 (Pattern Recognition)
// Find pair with sum in sorted array
// Which pattern?

// A) Sliding Window
// B) Two Pointers
// C) Hashing

// Ans 
// Q1  find mid = 5 
// Compare with target 5 < 7 so move the pointer to left ++ now the mid is 7 found at index 3 

// Q2 in binary search the array must be sorted because it cut the each steps into half so it must be sorted to correct index 

// Q3 the pair is [2,9]

// Q4 two pointers 


[2,4,6,8,10,12]
// index: 0 1 2 3 4 5
target = 10


left = 0
right = 5

mid = Math.floor((0 + 5) / 2)
    = Math.floor(2.5)
    = 2

arr[2] = 6

// 6 < 10 → go RIGHT

left = mid + 1 = 3
right = 5

mid = Math.floor((3 + 5) / 2)
    = Math.floor(4)
    = 4

    arr[4] = 10 // found 


// in bs always Always jump using: 
// left = mid + 1
// right = mid - 1

// key login in binary search
//  Use mid correctly
//  Understand jump logic
//  Avoid linear thinking

//  This is real binary search thinking


// Sliding Window + Hashing (MOST IMPORTANT FOR INTERVIEWS)

// Sliding Window (First Principle)

// Used when:
// continuous subarray / substring

[2,5,1,8,2]
window size = 3
// window size = 3 means 2 + 5 + 1

// First window
2 + 5 + 1 = 8

// Slide window
8 - 2 + 8 = 14

//  Remove left
//  Add new right

// core idea of sliding window is Reuse previous work

//  Hashing (First Principle)
// used when fast look up needed 

[3,7,2,9]
target = 10

// formula :
// needed = target - current
// Store → Check → O(1)

