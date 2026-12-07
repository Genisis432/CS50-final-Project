Design Decisions

The user interface is relatively simple and minimalistic. This was intentional, as I wanted to focus more on implementing the sorting algorithms correctly and developing the animation logic rather than spending most of my time on the visual design.

My main priority was functionality, particularly ensuring that each sorting algorithm could be visualized accurately, that the animations synchronized with the algorithm's execution, and that users could interact with the different sorting options.

As a result, the visual design is fairly basic and could be improved further. However, I believe the current interface serves its main purpose of making the sorting process understandable and interactive.

Sorting Algorithm Visualizer
CS50 Final Project
Overview

Sorting Algorithm Visualizer is an interactive web application that demonstrates how different sorting algorithms work through visual animations.

The project allows users to generate a collection of random numbers and watch how different sorting algorithms arrange those numbers in ascending order. Each algorithm is visualized using vertical bars, making it easier to understand how elements are compared, moved, and sorted.

Users can also customize the number of values, the range of generated numbers, animation speed, and transition style.

The purpose of this project is to make learning and understanding sorting algorithms more interactive and accessible.

Features
Six Sorting Algorithms: Visualizes six commonly used sorting algorithms.
Random Number Generation: Generates a random collection of unique numbers.
Custom Number Range: Allows users to specify the minimum and maximum values.
Adjustable Array Size: Users can choose how many numbers they want to sort.
Animation Speed Control: Allows users to adjust how quickly the sorting animations run.
Transition Styles: Supports linear, ease, ease-in, ease-out, and ease-in-out transitions.
Comparison Counter: Tracks the number of comparisons performed during sorting.
Swap Counter: Tracks the number of swaps performed during sorting.
Sorting Status: Displays the current state of the sorting process.
Visual Feedback: Highlights bars during comparisons and displays a completion animation when sorting finishes.
Sorting Algorithms

The application implements the following algorithms:

1. Bubble Sort

Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. This process continues until the entire collection is sorted.

Best Case: O(n)
Average Case: O(n²)
Worst Case: O(n²) 2. Selection Sort

Selection Sort repeatedly searches for the smallest element in the unsorted portion of the collection and moves it to its correct position.

Best Case: O(n²)
Average Case: O(n²)
Worst Case: O(n²) 3. Insertion Sort

Insertion Sort builds a sorted portion of the collection one element at a time by inserting each new element into its appropriate position.

Best Case: O(n)
Average Case: O(n²)
Worst Case: O(n²) 4. Merge Sort

Merge Sort uses the divide-and-conquer approach. It recursively divides the collection into smaller sections, sorts them, and merges them back together in the correct order.

Best Case: O(n log n)
Average Case: O(n log n)
Worst Case: O(n log n) 5. Quick Sort

Quick Sort selects a pivot element and partitions the collection so that smaller elements are placed before the pivot and larger elements after it. It then recursively sorts the resulting partitions.

Best Case: O(n log n)
Average Case: O(n log n)
Worst Case: O(n²) 6. Heap Sort

Heap Sort uses a binary heap data structure to organize the elements. It builds a max heap and repeatedly extracts the largest element until the collection is sorted.

Best Case: O(n log n)
Average Case: O(n log n)
Worst Case: O(n log n)
Technologies Used
HTML5: Provides the structure and input controls for the application.
CSS3: Handles the styling and layout of the application.
JavaScript: Implements the sorting algorithms, random number generation, animation logic, and interactive features.
SVG (Scalable Vector Graphics): Used to render and animate the bars representing the numbers being sorted.
Project Structure
text
sorting-visualizer/
│
├── index.html
├── style.css
├── script.js
└── README.md

File Descriptions
index.html contains the structure of the application, including the sorting controls, SVG display area, and statistics.
style.css contains the styling and layout of the application.
script.js contains the sorting algorithms, animation functions, and event listeners.
README.md contains the project documentation.
How to Run the Project
Download or clone the project repository.
Open the project folder.
Make sure index.html, style.css, and script.js are in the same directory.
Open index.html in a web browser.

No additional dependencies or installations are required.

How to Use
Open the application in your browser.
Select one of the six sorting algorithms.
Choose the transition style you want.
Enter the number of values you want to generate.
Set the minimum and maximum values for the random numbers.
Adjust the animation duration in milliseconds.
Click Begin Sort to start the visualization.
Observe the comparisons, swaps, and sorting status as the algorithm runs.
What I Learned

Through developing this project, I gained a deeper understanding of sorting algorithms and their differences in performance and implementation.

I also improved my understanding of:

JavaScript asynchronous programming and Promises.
DOM manipulation and event handling.
SVG elements and animations.
Array manipulation and data structures.
Divide-and-conquer algorithms.
Time complexity and algorithm analysis.
Managing animations alongside asynchronous operations.

One of the main challenges was synchronizing the visual animations with the execution of the sorting algorithms. I addressed this by using JavaScript Promises and asynchronous functions to ensure that animations complete before the algorithms proceed to their next operations.

Future Improvements

Some possible improvements include:

Adding a pause and resume feature.
Allowing users to generate a new collection without refreshing the page.
Adding more sorting algorithms, such as Radix Sort and Counting Sort.
Displaying the time taken by each algorithm.
Allowing users to compare two sorting algorithms side by side.
Improving responsiveness for smaller screens.
Author

Developed as my CS50 Final Project.
