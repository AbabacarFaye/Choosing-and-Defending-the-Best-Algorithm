const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];
function isNonOverlapping(taskList) {
  for (let i = 1; i < taskList.length; i++) {
    if (taskList[i].start < taskList[i - 1].end) {
      return false;
    }
  }
  return true;
}

function bruteForceMaxTasks(tasks) {
  const sorted = [...tasks].sort((a, b) => a.start - b.start);
  let maxCount = 0;

  const backtrack = (index, current) => {
    if (isNonOverlapping(current)) {
      maxCount = Math.max(maxCount, current.length);
    }

    for (let i = index; i < sorted.length; i++) {
      backtrack(i + 1, [...current, sorted[i]]);
    }
  };

  backtrack(0, []);
  return maxCount;
}

function greedyMaxTasks(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  let count = 0;
  let lastEnd = -Infinity;

  for (let task of sorted) {
    if (task.start >= lastEnd) {
      count++;
      lastEnd = task.end;
    }
  }

  return count;
}
console.log("Brute Force:", bruteForceMaxTasks(tasks));
console.log("Greedy:", greedyMaxTasks(tasks));
function generateTasks(n) {
  const tasks = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor(Math.random() * 10000);
    const end = start + Math.floor(Math.random() * 10) + 1;
    tasks.push({ start, end });
  }
  return tasks;
}

const bigTasks = generateTasks(10000);

console.time("Greedy");
greedyMaxTasks(bigTasks);
console.timeEnd("Greedy");











