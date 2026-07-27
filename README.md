# ALAB 308A.1.1: Event Loop Lab

## Part 1: Stack Overflow

This part uses recursion to see how many function calls JavaScript can handle before the call stack overflows. I used a try and catch block so the program could display the error and the final count.

Run with:

```bash
node stackOverFlow.js
```

## Part 2: Trampolines

This part flattens a deeply nested array into one normal array. I used a trampoline so the function could handle deep nesting without overflowing the call stack.

Run with:

```bash
node trampoline.js
```

## Part 3: Deferred Execution

This part finds and displays all prime numbers from 1 to 10,000. I used `setTimeout` so the browser could render the numbers while the calculation was running instead of freezing.

Open `index.html` with Live Server to run it.
