const form = document.querySelector("#controlForm");
const btnElmsCont = document.querySelector("#sort-btn-cont");
const displaySelectedSort = document.querySelector("#selected-sort");
const displaySelectedSortHeading = document.querySelector("#sort-heading");
const svgCont = document.querySelector("#svg-cont");
const rectCont = document.querySelector("#rect-cont");
const xAxisLine = document.querySelector("#x-axis");
const yAxisLine = document.querySelector("#y-axis");
const comparisons = document.querySelector("#comp-value");
const swaps = document.querySelector("#swap-value");
const status = document.querySelector("#status-value");

const sortAmnt = document.querySelector("#number");

const minValue = document.querySelector("#min-value");
const maxValue = document.querySelector("#max-value");

const errMsg = document.querySelector("#err-msg");

const sortingAlgorithmNames = {
  "bubble-s": "Bubble Sort",
  "select-s": "Selection Sort",
  "insertion-s": "Insertion Sort",
  "merge-s": "Merge Sort",
  "quick-s": "Quick Sort",
  "heap-s": "Heap Sort",
};

const sortingAlgorithmCalls = {
  "bubble-s": bubbleSort,
  "select-s": selectionSort,
  "insertion-s": insertionSort,
  "merge-s": mergeSort,
  "quick-s": quickSort,
  "heap-s": heapSort,
};

const height = 400;
const width = svgCont.getBoundingClientRect().width;

function getTimeDuration() {
  return Math.max(0, Number(document.querySelector("#time-dura").value) || 0);
}

let selectedSort = null;

let swapCount = 0;
let comparisonsAmount = 0;

svgCont.setAttribute("height", height);

const yAxisStart = 0.9 * height;
const xAxisStart = 0.05 * width;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errMsg.textContent = "";

  if (!selectedSort) {
    errMsg.textContent = "Please choose a sorting algorithm first.";
    return;
  }

  const formdata = new FormData(e.target);
  const transType = formdata.get("timing");
  const sortNum = formdata.get("number");
  const minVal = formdata.get("min_value");
  const maxVal = formdata.get("max_value");

  if (Number(maxVal) - Number(minVal) < Number(sortNum)) {
    errMsg.textContent =
      "Not enough unique numbers in the selected range. Please increase the range or decrease the number of values";
    return;
  }

  displaySelectedSortHeading.textContent = sortingAlgorithmNames[selectedSort];

  const selectedAlgo = sortingAlgorithmCalls[selectedSort];

  if (typeof selectedAlgo !== "function") {
    errMsg.textContent = "That algorithm isn't implemented yet.";
    return;
  }

  const numbers = populateArr(sortNum, minVal, maxVal);

  nums = numbers.length;
  selecFunc(selectedAlgo, numbers, transType);
});

btnElmsCont.addEventListener("click", (event) => {
  const target = event.target.closest("button");

  if (!target) return;

  Array.from(btnElmsCont.children).forEach((child) => {
    child.classList.remove("active");
  });

  target.classList.add("active");

  selectedSort = target.value;

  displaySelectedSort.textContent =
    "Selected: " + sortingAlgorithmNames[selectedSort];
});

function selecFunc(algo, number, transition) {
  renderRect(number, transition);
  algo(number, transition);
}

function renderRect(nums, transition) {
  rectCont.replaceChildren();

  const spaceBtwn = 0.01 * width;
  const xPos = xAxisStart;

  const barWidth =
    (xAxisLine.getBoundingClientRect().width - spaceBtwn * nums.length) /
    nums.length;

  let i = 1;
  let currentXpos = xPos + spaceBtwn;

  for (let num of nums) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");

    g.style.transition = `transform ${getTimeDuration()}ms ${transition}`;

    g.setAttribute("x", currentXpos);
    g.setAttribute("value", num);
    g.setAttribute("offset", 0);

    const barHeight =
      10 +
      ((num - Math.min(...nums)) / (Math.max(...nums) - Math.min(...nums))) *
        (height - (height - yAxisLine.getBoundingClientRect().height + 10));

    const yPos = yAxisStart - barHeight;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

    rect.setAttribute("id", "rect-" + i);
    rect.setAttribute("x", currentXpos);
    rect.setAttribute("y", yPos);
    rect.setAttribute("height", barHeight);
    rect.setAttribute("width", barWidth);
    rect.setAttribute("fill", "blue");
    rect.setAttribute("name", "rect");
    rect.setAttribute("value", num);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");

    text.setAttribute("x", barWidth * 0.5 + currentXpos);
    text.setAttribute("y", yPos * 0.9);
    text.setAttribute("fill", "white");
    text.setAttribute("font-size", 10);
    text.setAttribute("text-anchor", "middle");
    text.textContent = num;

    i++;

    currentXpos += spaceBtwn + barWidth;

    g.append(rect, text);
    rectCont.append(g);
  }
}

function populateArr(num, min, max) {
  const numbers = new Set();

  while (numbers.size < num) {
    const randomNum = Math.floor(Math.random() * (max - min + 1) + min);

    if (randomNum === 0) {
      continue;
    }

    numbers.add(randomNum);
  }

  return [...numbers];
}

function swap(a, b) {
  return new Promise((res) => {
    const aPos = Number(a.getAttribute("x")) + Number(a.getAttribute("offset"));

    const bPos = Number(b.getAttribute("x")) + Number(b.getAttribute("offset"));

    a.setAttribute("offset", bPos - Number(a.getAttribute("x")));

    b.setAttribute("offset", aPos - Number(b.getAttribute("x")));

    let finished = 0;

    function onTransitionEnd(e) {
      if (e.propertyName !== "transform") return;

      e.currentTarget.removeEventListener("transitionend", onTransitionEnd);

      finished++;

      if (finished === 2) {
        res();
      }
    }

    a.addEventListener("transitionend", onTransitionEnd);
    b.addEventListener("transitionend", onTransitionEnd);

    a.style.transform = `translateX(${a.getAttribute("offset")}px)`;

    b.style.transform = `translateX(${b.getAttribute("offset")}px)`;
  });
}

function resetDisplay() {
  swaps.textContent = 0;
  comparisons.textContent = 0;
  status.textContent = "Not started";

  swapCount = 0;
  comparisonsAmount = 0;
}

async function completionAnim(children) {
  for (const child of children) {
    highlightBar(child);

    await new Promise((res) => setTimeout(res, getTimeDuration()));
  }

  children.forEach((child) => restoreBar(child));
}

function highlightBar(bar) {
  bar.querySelector("rect").setAttribute("fill", "yellow");
}

function restoreBar(bar) {
  bar.querySelector("rect").setAttribute("fill", "blue");
}

async function bubbleSort(arr) {
  resetDisplay();

  let swapped = true;

  const children = [...rectCont.querySelectorAll("g")];

  let j = 0;

  while (swapped === true) {
    swapped = false;
    status.textContent = "Pending";

    for (let i = 0; i < children.length - 1 - j; i++) {
      comparisons.textContent = comparisonsAmount++;

      highlightBar(children[i]);
      highlightBar(children[i + 1]);

      await new Promise((res) => setTimeout(res, getTimeDuration()));

      if (
        Number(children[i].getAttribute("value")) >
        Number(children[i + 1].getAttribute("value"))
      ) {
        swapCount++;
        swaps.textContent = swapCount;

        await swap(children[i], children[i + 1]);

        [children[i], children[i + 1]] = [children[i + 1], children[i]];

        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];

        swapped = true;
      } else {
        await new Promise((res) => setTimeout(res, getTimeDuration()));
      }

      restoreBar(children[i]);
      restoreBar(children[i + 1]);
    }

    j++;
  }

  status.textContent = "Completed";

  completionAnim(children);

  return arr;
}

async function selectionSort(arr) {
  resetDisplay();

  const children = [...rectCont.querySelectorAll("g")];

  let minIndex = 0;

  status.textContent = "Pending";

  for (let i = 0; i < children.length - 1; i++) {
    let minimum = children[i];

    highlightBar(children[i]);

    for (let j = i + 1; j <= children.length - 1; j++) {
      highlightBar(children[j]);

      comparisonsAmount++;
      comparisons.textContent = comparisonsAmount;

      await new Promise((res) => setTimeout(res, getTimeDuration()));

      if (
        Number(children[j].getAttribute("value")) <
        Number(minimum.getAttribute("value"))
      ) {
        restoreBar(minimum);

        minimum = children[j];

        highlightBar(minimum);

        continue;
      }

      restoreBar(children[j]);
    }

    minIndex = Number(children.indexOf(minimum));

    if (minIndex !== i) {
      await swap(children[i], children[minIndex]);

      [children[i], children[minIndex]] = [children[minIndex], children[i]];

      swapCount++;
      swaps.textContent = swapCount;
    }
  }

  status.textContent = "Completed";

  highlightBar(children[children.length - 1]);

  completionAnim(children);
}

async function insertionSort() {
  const children = [...rectCont.querySelectorAll("g")];

  resetDisplay();

  for (let i = 0; i < children.length; i++) {
    key = children[i];

    highlightBar(children[i]);

    if (i - 1 < 0) {
      await new Promise((res) => setTimeout(res, getTimeDuration()));

      continue;
    }

    for (let j = i, found = true; found === true; j--) {
      highlightBar(children[j]);

      if (j - 1 < 0) {
        break;
      }

      comparisonsAmount++;
      comparisons.textContent = comparisonsAmount;

      highlightBar(children[j - 1]);

      await new Promise((res) => setTimeout(res, getTimeDuration()));

      if (
        Number(children[j].getAttribute("value")) <
        Number(children[j - 1].getAttribute("value"))
      ) {
        await swap(children[j], children[j - 1]);

        [children[j], children[j - 1]] = [children[j - 1], children[j]];

        swapCount++;
        swaps.textContent = swapCount;
      } else {
        await new Promise((res) => setTimeout(res, getTimeDuration()));

        found = false;
      }
    }
  }

  completionAnim(children);
}

async function mergeSort(nums, transition) {
  resetDisplay();
  const children = Array.from(rectCont.querySelectorAll("g"));

  const barsByValue = new Map(
    children.map((bar) => [Number(bar.getAttribute("value")), bar]),
  );

  const bars = nums.map((num) => barsByValue.get(Number(num)));

  const slots = [...children].sort(
    (a, b) => Number(a.getAttribute("x")) - Number(b.getAttribute("x")),
  );

  async function animateMergeGroup(merged, startIndex) {
    const liftHeight = 45;

    merged.forEach((bar) => {
      bar.style.transition = `transform ${getTimeDuration()}ms ${transition}`;
      bar.style.transform = `translate(0px, -${liftHeight}px)`;
    });

    await new Promise((res) => setTimeout(res, getTimeDuration()));

    merged.forEach((bar, i) => {
      const baseX = Number(bar.getAttribute("x"));
      const targetX = Number(slots[startIndex + i].getAttribute("x"));

      const offset = targetX - baseX;

      bar.setAttribute("offset", offset);
      bar.style.transform = `translate(${offset}px, -${liftHeight}px)`;
    });

    await new Promise((res) => setTimeout(res, getTimeDuration()));

    merged.forEach((bar) => {
      bar.style.transform = `translate(${bar.getAttribute("offset")}px, 0px)`;
    });

    await new Promise((res) => setTimeout(res, getTimeDuration()));

    merged.forEach(restoreBar);
  }

  async function sort(nums, startIndex) {
    if (nums.length <= 1) {
      return nums;
    }

    const mid = Math.floor(nums.length / 2);

    const left = await sort(nums.slice(0, mid), startIndex);

    const right = await sort(nums.slice(mid), startIndex + mid);

    const merged = [];

    let l = 0;
    let r = 0;

    while (l < left.length && r < right.length) {
      highlightBar(left[l]);
      highlightBar(right[r]);

      comparisonsAmount++;
      comparisons.textContent = comparisonsAmount;

      await new Promise((res) => setTimeout(res, getTimeDuration()));

      const leftValue = Number(left[l].getAttribute("value"));

      const rightValue = Number(right[r].getAttribute("value"));

      if (leftValue <= rightValue) {
        merged.push(left[l]);
        l++;
      } else {
        merged.push(right[r]);
        r++;
      }
    }

    while (l < left.length) {
      merged.push(left[l]);
      l++;
    }

    while (r < right.length) {
      merged.push(right[r]);
      r++;
    }

    await animateMergeGroup(merged, startIndex);

    return merged;
  }

  status.textContent = "Pending";

  const sorted = await sort(bars, 0);

  status.textContent = "Completed";

  await completionAnim(sorted);

  return sorted;
}

async function quickSort(nums, transition) {
  resetDisplay();
  const children = Array.from(rectCont.querySelectorAll("g"));

  const barsByValue = new Map(
    children.map((bar) => [Number(bar.getAttribute("value")), bar]),
  );

  const bars = nums.map((num) => barsByValue.get(Number(num)));

  async function swapBars(i, j) {
    if (i === j) return;

    await swap(bars[i], bars[j]);

    [bars[i], bars[j]] = [bars[j], bars[i]];

    swapCount++;
    swaps.textContent = swapCount;
  }

  async function partition(low, high) {
    const pivotBar = bars[high];
    const pivot = Number(pivotBar.getAttribute("value"));

    let j = low - 1;

    for (let i = low; i < high; i++) {
      highlightBar(bars[i]);
      highlightBar(pivotBar);

      comparisonsAmount++;
      comparisons.textContent = comparisonsAmount;
      await new Promise((res) => setTimeout(res, getTimeDuration()));

      const currentValue = Number(bars[i].getAttribute("value"));

      if (currentValue < pivot) {
        j++;
        await swapBars(i, j);
      }
    }

    await swapBars(j + 1, high);

    bars.slice(low, high + 1).forEach((bar) => restoreBar(bar));

    return j + 1;
  }

  async function sort(low, high) {
    if (low >= high) return;

    const pivotIndex = await partition(low, high);

    await sort(low, pivotIndex - 1);
    await sort(pivotIndex + 1, high);
  }

  status.textContent = "Sorting";

  await sort(0, bars.length - 1);

  status.textContent = "Completed";
  await completionAnim(bars);
}

async function heapSort(arr) {
  resetDisplay();

  const children = Array.from(rectCont.querySelectorAll("g"));

  const barsByValue = new Map(
    children.map((bar) => [Number(bar.getAttribute("value")), bar]),
  );

  const heap = arr.map((num) => barsByValue.get(Number(num)));

  async function compare(i, j) {
    const first = heap[i];
    const second = heap[j];

    highlightBar(first);
    highlightBar(second);

    comparisonsAmount++;
    comparisons.textContent = comparisonsAmount;

    await new Promise((res) => setTimeout(res, getTimeDuration()));

    const result =
      Number(first.getAttribute("value")) >
      Number(second.getAttribute("value"));

    restoreBar(first);
    restoreBar(second);

    return result;
  }

  async function swapHeap(i, j) {
    const first = heap[i];
    const second = heap[j];

    await swap(first, second);

    [heap[i], heap[j]] = [heap[j], heap[i]];
    [arr[i], arr[j]] = [arr[j], arr[i]];

    swapCount++;
    swaps.textContent = swapCount;

    restoreBar(heap[i]);
    restoreBar(heap[j]);
  }

  async function heapify(size, root) {
    while (true) {
      let largest = root;

      const left = 2 * root + 1;
      const right = 2 * root + 2;

      if (left < size && (await compare(left, largest))) {
        largest = left;
      }

      if (right < size && (await compare(right, largest))) {
        largest = right;
      }

      if (largest === root) {
        break;
      }

      await swapHeap(root, largest);

      root = largest;
    }
  }

  status.textContent = "Building max heap";

  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    await heapify(heap.length, i);
  }

  for (let end = heap.length - 1; end > 0; end--) {
    status.textContent = "Extracting maximum";

    highlightBar(heap[0]);
    highlightBar(heap[end]);

    await new Promise((res) => setTimeout(res, getTimeDuration()));

    await swapHeap(0, end);

    restoreBar(heap[end]);

    status.textContent = "Restoring max heap";

    await heapify(end, 0);
  }

  status.textContent = "Completed";

  await completionAnim(heap);

  return arr;
}
