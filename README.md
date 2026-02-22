# Text Editor Stack

A simple text editor implemented in JavaScript that uses a stack 
data structure to support add, delete, and undo operations.

## How It Works

The editor uses a stack (Last In, First Out) to track every 
operation performed. This allows the undo feature to revert 
the most recent change at any time.

## Features

- Add a character to the text
- Delete the last character
- Undo the last operation
- Handles multiple consecutive undos

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/text-editor-stack.git

2. Navigate into the project folder:
   cd text-editor-stack

3. Install dependencies:
   npm install

4. Run the program:
   node text_editor.js

5. Run the tests:
   npm test

## Test Cases

### Normal Cases
1. Add a single character
2. Add multiple characters
3. Delete the last character
4. Undo an add operation
5. Undo a delete operation
6. Multiple consecutive undos

### Edge Cases
1. Delete from empty text - does not crash
2. Undo with empty stack - does not crash
3. Undo more times than operations - does not crash

## Time & Space Complexity

| Operation  | Time | Space |
|------------|------|-------|
| addText    | O(1) | O(1)  |
| deleteText | O(1) | O(1)  |
| undo       | O(1) | O(1)  |

Overall space complexity is O(n) where n is the number 
of operations stored in the stack.

## Technologies Used

- JavaScript
- Jest (testing framework)

## Author
Eric Cashman
AD311