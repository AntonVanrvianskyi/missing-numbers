For checking please run this command: node index.js

Description
The algorithm requires a single pass through the sequence to calculate the actual sum and sum of squares.
Both operations are linear with respect to the size of the input. Therefore, the time complexity is O(N), where N is the length of the sequence.
Algorithm stores few variables
    sums and temporary values
space complexity is O(1)

short steps descriptions in function
1. First, we compute what the total sum and the total sum of squares should be if no numbers were missing (using formulas for arithmetic progression).
2. Then, we compute the actual sum and the actual sum of squares from the given sequence.
3. By subtracting, we find the combined value of the two missing numbers (a + b) and the combined value of their squares
4. Using these values, we calculate the product of the missing numbers
5. Finally, we solve a quadratic equation
