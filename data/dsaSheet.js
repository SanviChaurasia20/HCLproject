window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.dsaTopics = [
  {
    id: "topic-arrays",
    title: "1. Arrays & Hashing",
    description: "Prefix sums, hash maps, Kadane's algorithm, matrix & frequency tricks.",
    problems: [
      {
        id: "dsa-1",
        title: "Two Sum",
        difficulty: "Easy",
        companies: ["Amazon", "Google", "TCS", "Accenture"],
        pattern: "HashMap Lookup",
        hint: "Store visited numbers and their indices in a map; check if (target - num) already exists.",
        approach: "Iterate once through nums. For each x, check if complement = target - x exists in seen map. If yes, return [seen[complement], i]; else store seen[x] = i.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`
      },
      {
        id: "dsa-2",
        title: "Maximum Subarray (Kadane's Algorithm)",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Flipkart", "Infosys"],
        pattern: "Kadane's / Greedy DP",
        hint: "At each index, decide whether to extend the previous subarray or start fresh at nums[i].",
        approach: "Maintain curr = max(nums[i], curr + nums[i]) and best = max(best, curr). Handles all-negative arrays cleanly when initialized to nums[0].",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}`
      },
      {
        id: "dsa-3",
        title: "Subarray Sum Equals K",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Goldman Sachs"],
        pattern: "Prefix Sum + HashMap",
        hint: "If prefixSum[j] - prefixSum[i] == k, then subarray (i..j] sums to k.",
        approach: "Keep running prefix sum and a map of prefixSum -> count (seeded with {0: 1}). Add freq.get(sum - k) to answer at each step.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}`
      },
      {
        id: "dsa-4",
        title: "Product of Array Except Self",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Atlassian"],
        pattern: "Prefix & Suffix Products",
        hint: "Compute left running products into output array, then multiply right running products in a reverse pass.",
        approach: "Two passes without division: res[i] stores product of elements left of i, then multiply by suffix accumulator from right to left.",
        complexity: "Time: O(N) • Space: O(1) extra",
        code: `function productExceptSelf(nums) {
  const n = nums.length, res = Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }
  return res;
}`
      },
      {
        id: "dsa-5",
        title: "Merge Overlapping Intervals",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Atlassian", "Flipkart"],
        pattern: "Sort + Interval Sweep",
        hint: "Sort intervals by start time, then compare current start with the last merged interval's end.",
        approach: "Sort by interval[0]. Push first interval to merged. For each next interval, if next[0] <= last[1], update last[1] = max(last[1], next[1]); else push next.",
        complexity: "Time: O(N log N) • Space: O(N)",
        code: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = res[res.length - 1];
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else res.push(intervals[i]);
  }
  return res;
}`
      }
    ]
  },
  {
    id: "topic-twopointers",
    title: "2. Two Pointers & Sliding Window",
    description: "Fixed & variable windows, pair finding, substring frequencies.",
    problems: [
      {
        id: "dsa-6",
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        companies: ["Amazon", "TCS", "Microsoft", "Goldman Sachs"],
        pattern: "Running Minimum",
        hint: "Track the lowest price seen so far; max profit at day i is price[i] - minPrice.",
        approach: "Single scan tracking minPrice and maxProfit.",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function maxProfit(prices) {
  let minP = Infinity, best = 0;
  for (const p of prices) {
    minP = Math.min(minP, p);
    best = Math.max(best, p - minP);
  }
  return best;
}`
      },
      {
        id: "dsa-7",
        title: "Container With Most Water",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Flipkart"],
        pattern: "Opposite Two Pointers",
        hint: "Move the pointer pointing to the shorter wall inward.",
        approach: "Area is limited by min(height[l], height[r]) * (r - l). Moving the taller pointer can never increase min height while width shrinks, so always advance the shorter pointer.",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function maxArea(h) {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++; else r--;
  }
  return best;
}`
      },
      {
        id: "dsa-8",
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Google", "Atlassian"],
        pattern: "Variable Sliding Window",
        hint: "Store the last seen index of each character and jump left pointer past duplicates.",
        approach: "Maintain left boundary l and map lastIndex. When char c repeats inside [l..r], jump l = lastIndex.get(c) + 1.",
        complexity: "Time: O(N) • Space: O(min(N, Σ))",
        code: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;
    last.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`
      },
      {
        id: "dsa-9",
        title: "3Sum",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Microsoft", "Infosys"],
        pattern: "Sort + Two Pointers",
        hint: "Sort array, fix i, then run two pointers on [i+1..n-1] while skipping duplicates.",
        approach: "After sorting, skip duplicate i values. For target -nums[i], move l and r inward and skip duplicate l/r values when a triplet matches.",
        complexity: "Time: O(N²) • Space: O(1) extra",
        code: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      } else if (sum < 0) l++; else r--;
    }
  }
  return res;
}`
      },
      {
        id: "dsa-10",
        title: "Trapping Rain Water",
        difficulty: "Hard",
        companies: ["Amazon", "Google", "Goldman Sachs", "Flipkart"],
        pattern: "Two Pointers (LeftMax / RightMax)",
        hint: "Water above i depends on min(maxLeft, maxRight) - height[i].",
        approach: "Maintain l, r, leftMax, rightMax. Process whichever side has smaller height since its bottleneck max is guaranteed.",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function trap(h) {
  let l = 0, r = h.length - 1, lMax = 0, rMax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) {
      lMax = Math.max(lMax, h[l]);
      water += lMax - h[l++];
    } else {
      rMax = Math.max(rMax, h[r]);
      water += rMax - h[r--];
    }
  }
  return water;
}`
      }
    ]
  },
  {
    id: "topic-bs",
    title: "3. Binary Search",
    description: "Rotated arrays, search space reduction, and Binary Search on Answer.",
    problems: [
      {
        id: "dsa-11",
        title: "Search in Rotated Sorted Array",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Flipkart", "Accenture"],
        pattern: "Modified Binary Search",
        hint: "At least one half [lo..mid] or [mid..hi] is always strictly sorted.",
        approach: "Check which half is sorted by comparing nums[lo] <= nums[mid]. If target lies in the sorted half's range, narrow to it; else search the other half.",
        complexity: "Time: O(log N) • Space: O(1)",
        code: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`
      },
      {
        id: "dsa-12",
        title: "Koko Eating Bananas",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Atlassian"],
        pattern: "Binary Search on Answer",
        hint: "Speed k is monotonic: if speed k works within h hours, any speed > k also works.",
        approach: "Binary search k in [1, max(piles)]. Compute total hours = sum(ceil(p / k)). Minimize valid k.",
        complexity: "Time: O(N log M) • Space: O(1)",
        code: `function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / mid);
    if (hrs <= h) hi = mid; else lo = mid + 1;
  }
  return lo;
}`
      },
      {
        id: "dsa-13",
        title: "Allocate Minimum Pages (Aggressive Cows Pattern)",
        difficulty: "Hard",
        companies: ["Google", "Infosys", "Flipkart", "Amazon"],
        pattern: "Binary Search on Answer",
        hint: "Search the maximum pages assigned to any student in [max(pages), sum(pages)].",
        approach: "Greedy check: count students needed if max pages per student <= mid. If students <= k, mid is feasible so try smaller.",
        complexity: "Time: O(N log S) • Space: O(1)",
        code: `function allocatePages(arr, k) {
  if (k > arr.length) return -1;
  let lo = Math.max(...arr), hi = arr.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let students = 1, cur = 0;
    for (const p of arr) {
      if (cur + p > mid) { students++; cur = p; }
      else cur += p;
    }
    if (students <= k) hi = mid; else lo = mid + 1;
  }
  return lo;
}`
      },
      {
        id: "dsa-14",
        title: "Median of Two Sorted Arrays",
        difficulty: "Hard",
        companies: ["Google", "Goldman Sachs", "Microsoft"],
        pattern: "Binary Search Partition",
        hint: "Binary search the cut index in the smaller array so left half has (m+n+1)/2 elements.",
        approach: "Ensure A is smaller array. Partition A at i and B at j = half - i such that A[i-1] <= B[j] and B[j-1] <= A[i].",
        complexity: "Time: O(log min(M, N)) • Space: O(1)",
        code: `function findMedianSortedArrays(A, B) {
  if (A.length > B.length) return findMedianSortedArrays(B, A);
  const m = A.length, n = B.length, half = (m + n + 1) >> 1;
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = (lo + hi) >> 1, j = half - i;
    const aL = i > 0 ? A[i - 1] : -Infinity, aR = i < m ? A[i] : Infinity;
    const bL = j > 0 ? B[j - 1] : -Infinity, bR = j < n ? B[j] : Infinity;
    if (aL <= bR && bL <= aR) {
      if ((m + n) % 2) return Math.max(aL, bL);
      return (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    }
    if (aL > bR) hi = i - 1; else lo = i + 1;
  }
}`
      }
    ]
  },
  {
    id: "topic-ll",
    title: "4. Linked List",
    description: "Fast/slow pointers, in-place reversal, LRU Cache & merge.",
    problems: [
      {
        id: "dsa-15",
        title: "Reverse Linked List",
        difficulty: "Easy",
        companies: ["TCS", "Accenture", "Microsoft", "Amazon"],
        pattern: "3-Pointer Iterative Reversal",
        hint: "Track prev, curr, and save next before reversing curr.next = prev.",
        approach: "Loop while curr != null, flip curr.next to prev, advance prev and curr.",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`
      },
      {
        id: "dsa-16",
        title: "Linked List Cycle II (Find Cycle Start)",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Infosys"],
        pattern: "Floyd's Tortoise & Hare",
        hint: "Once slow == fast, reset one pointer to head and advance both 1 step at a time.",
        approach: "Distance from head to cycle start equals distance from meeting point to cycle start modulo cycle length.",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next; fast = fast.next.next;
    if (slow === fast) {
      slow = head;
      while (slow !== fast) { slow = slow.next; fast = fast.next; }
      return slow;
    }
  }
  return null;
}`
      },
      {
        id: "dsa-17",
        title: "Merge K Sorted Lists",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Atlassian"],
        pattern: "Divide & Conquer / Min-Heap",
        hint: "Pairwise merge lists like merge sort, or keep a min-heap of size K.",
        approach: "Divide and conquer pairwise merging reduces complexity to O(N log K) with O(1) extra space iteratively.",
        complexity: "Time: O(N log K) • Space: O(1) iterative",
        code: `function mergeTwo(a, b) {
  const dummy = { val: 0, next: null };
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}`
      },
      {
        id: "dsa-18",
        title: "LRU Cache Design",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Flipkart", "Atlassian"],
        pattern: "HashMap + Doubly Linked List",
        hint: "In JS, Map preserves insertion order; in C++/Java use unordered_map + doubly linked list.",
        approach: "On get(key), move node to most-recent end. On put(key, val), insert/update at most-recent end and evict least-recent head when over capacity.",
        complexity: "Time: O(1) per op • Space: O(Capacity)",
        code: `class LRUCache {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key); this.map.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, val);
    if (this.map.size > this.cap) this.map.delete(this.map.keys().next().value);
  }
}`
      }
    ]
  },
  {
    id: "topic-stack",
    title: "5. Stack & Queue",
    description: "Valid brackets, monotonic stacks, sliding window max & histogram.",
    problems: [
      {
        id: "dsa-19",
        title: "Valid Parentheses",
        difficulty: "Easy",
        companies: ["TCS", "Accenture", "Amazon", "Flipkart"],
        pattern: "Stack Matching",
        hint: "Push expected closing bracket for every opening bracket.",
        approach: "Scan characters; push closing pair on opener, pop and compare on closer. Stack must be empty at the end.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function isValid(s) {
  const st = [], map = { '(': ')', '[': ']', '{': '}' };
  for (const ch of s) {
    if (map[ch]) st.push(map[ch]);
    else if (st.pop() !== ch) return false;
  }
  return st.length === 0;
}`
      },
      {
        id: "dsa-20",
        title: "Next Greater Element / Daily Temperatures",
        difficulty: "Medium",
        companies: ["Amazon", "Flipkart", "Microsoft"],
        pattern: "Monotonic Decreasing Stack",
        hint: "Store indices on a stack whose values are strictly decreasing.",
        approach: "Whenever current temp > temp[stack.top()], pop idx and set ans[idx] = i - idx.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function dailyTemperatures(T) {
  const res = Array(T.length).fill(0), st = [];
  for (let i = 0; i < T.length; i++) {
    while (st.length && T[i] > T[st[st.length - 1]]) {
      const idx = st.pop();
      res[idx] = i - idx;
    }
    st.push(i);
  }
  return res;
}`
      },
      {
        id: "dsa-21",
        title: "Sliding Window Maximum",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Goldman Sachs"],
        pattern: "Monotonic Deque",
        hint: "Keep indices in deque in decreasing order of values; drop out-of-window front indices.",
        approach: "Front of deque always holds the max index for the current window of size k.",
        complexity: "Time: O(N) • Space: O(K)",
        code: `function maxSlidingWindow(nums, k) {
  const dq = [], res = [];
  for (let i = 0; i < nums.length; i++) {
    if (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) res.push(nums[dq[0]]);
  }
  return res;
}`
      },
      {
        id: "dsa-22",
        title: "Largest Rectangle in Histogram",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Flipkart"],
        pattern: "Monotonic Increasing Stack",
        hint: "When a shorter bar arrives, pop taller bars and compute area with popped bar as minimum height.",
        approach: "Append sentinel 0 height at end to flush stack cleanly; width spans from new stack top + 1 to i - 1.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function largestRectangleArea(h) {
  const st = []; let best = 0;
  for (let i = 0; i <= h.length; i++) {
    const cur = i === h.length ? 0 : h[i];
    while (st.length && cur < h[st[st.length - 1]]) {
      const height = h[st.pop()];
      const width = st.length ? i - st[st.length - 1] - 1 : i;
      best = Math.max(best, height * width);
    }
    st.push(i);
  }
  return best;
}`
      }
    ]
  },
  {
    id: "topic-recursion",
    title: "6. Recursion & Backtracking",
    description: "Subsets, permutations, combination sum & N-Queens.",
    problems: [
      {
        id: "dsa-23",
        title: "Subsets (Power Set)",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "TCS"],
        pattern: "Pick / Not-Pick Backtracking",
        hint: "At index i, either include nums[i] or skip it.",
        approach: "DFS with start index pushing a copy of path at each recursion node.",
        complexity: "Time: O(N · 2^N) • Space: O(N)",
        code: `function subsets(nums) {
  const res = [];
  function dfs(idx, path) {
    res.push([...path]);
    for (let i = idx; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1, path);
      path.pop();
    }
  }
  dfs(0, []);
  return res;
}`
      },
      {
        id: "dsa-24",
        title: "Combination Sum",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Airbnb"],
        pattern: "Unbounded Backtracking",
        hint: "Stay at index i (instead of i+1) when picking candidates[i] since reuse is allowed.",
        approach: "Recurse with remaining target; prune immediately if rem < 0.",
        complexity: "Time: O(2^T) • Space: O(T)",
        code: `function combinationSum(cands, target) {
  const res = [];
  function dfs(i, rem, path) {
    if (rem === 0) return res.push([...path]);
    if (rem < 0 || i === cands.length) return;
    path.push(cands[i]);
    dfs(i, rem - cands[i], path);
    path.pop();
    dfs(i + 1, rem, path);
  }
  dfs(0, target, []);
  return res;
}`
      },
      {
        id: "dsa-25",
        title: "Word Search in Grid",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Atlassian"],
        pattern: "Grid DFS + In-place Visited",
        hint: "Temporarily mark board[r][c] = '#' before recursing in 4 directions, then restore it.",
        approach: "Try starting DFS from every cell matching word[0]. Backtrack state on exit.",
        complexity: "Time: O(M·N·4^L) • Space: O(L)",
        code: `function exist(board, word) {
  const R = board.length, C = board[0].length;
  function dfs(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] !== word[k]) return false;
    const tmp = board[r][c]; board[r][c] = '#';
    const ok = dfs(r+1,c,k+1) || dfs(r-1,c,k+1) || dfs(r,c+1,k+1) || dfs(r,c-1,k+1);
    board[r][c] = tmp;
    return ok;
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}`
      },
      {
        id: "dsa-26",
        title: "N-Queens",
        difficulty: "Hard",
        companies: ["Google", "Microsoft", "Infosys"],
        pattern: "Row-by-Row Backtracking + Diagonal Sets",
        hint: "Track occupied columns, (r - c) main diagonals, and (r + c) anti-diagonals in O(1).",
        approach: "Place 1 queen per row; skip columns/diagonals already occupied.",
        complexity: "Time: O(N!) • Space: O(N)",
        code: `function solveNQueens(n) {
  const res = [], cols = new Set(), d1 = new Set(), d2 = new Set();
  const board = Array.from({ length: n }, () => Array(n).fill('.'));
  function backtrack(r) {
    if (r === n) return res.push(board.map(row => row.join('')));
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
      cols.add(c); d1.add(r - c); d2.add(r + c); board[r][c] = 'Q';
      backtrack(r + 1);
      cols.delete(c); d1.delete(r - c); d2.delete(r + c); board[r][c] = '.';
    }
  }
  backtrack(0);
  return res;
}`
      }
    ]
  },
  {
    id: "topic-trees",
    title: "7. Trees & Binary Search Trees",
    description: "Level order, LCA, diameter, BST validation & serialization.",
    problems: [
      {
        id: "dsa-27",
        title: "Binary Tree Level Order Traversal",
        difficulty: "Easy",
        companies: ["Amazon", "Microsoft", "TCS"],
        pattern: "BFS Queue by Level Size",
        hint: "Snapshot queue.length at the start of each level.",
        approach: "Pop exactly levelSize nodes per iteration and enqueue their non-null children.",
        complexity: "Time: O(N) • Space: O(N)",
        code: `function levelOrder(root) {
  if (!root) return [];
  const q = [root], res = [];
  while (q.length) {
    const len = q.length, lvl = [];
    for (let i = 0; i < len; i++) {
      const node = q.shift();
      lvl.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(lvl);
  }
  return res;
}`
      },
      {
        id: "dsa-28",
        title: "Diameter of Binary Tree",
        difficulty: "Easy",
        companies: ["Amazon", "Google", "Flipkart"],
        pattern: "Postorder Height + Global Max",
        hint: "Longest path through node = leftHeight + rightHeight.",
        approach: "Return 1 + max(L, R) up to parent while updating global diameter = max(diameter, L + R).",
        complexity: "Time: O(N) • Space: O(H)",
        code: `function diameterOfBinaryTree(root) {
  let ans = 0;
  function height(node) {
    if (!node) return 0;
    const l = height(node.left), r = height(node.right);
    ans = Math.max(ans, l + r);
    return 1 + Math.max(l, r);
  }
  height(root);
  return ans;
}`
      },
      {
        id: "dsa-29",
        title: "Lowest Common Ancestor (LCA) of Binary Tree",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Microsoft", "Atlassian"],
        pattern: "Postorder DFS",
        hint: "If current node is p or q, return it. If both left and right subtrees return non-null, current node is LCA.",
        approach: "Single postorder traversal returning non-null match up the call stack.",
        complexity: "Time: O(N) • Space: O(H)",
        code: `function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  return (left && right) ? root : (left || right);
}`
      },
      {
        id: "dsa-30",
        title: "Validate Binary Search Tree",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Goldman Sachs"],
        pattern: "Min/Max Bounds Recursion",
        hint: "Every node must lie strictly inside (minBound, maxBound) inherited from ancestors.",
        approach: "Pass (low, node.val) to left child and (node.val, high) to right child.",
        complexity: "Time: O(N) • Space: O(H)",
        code: `function isValidBST(root, low = -Infinity, high = Infinity) {
  if (!root) return true;
  if (root.val <= low || root.val >= high) return false;
  return isValidBST(root.left, low, root.val) && isValidBST(root.right, root.val, high);
}`
      },
      {
        id: "dsa-31",
        title: "Binary Tree Maximum Path Sum",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Flipkart"],
        pattern: "Postorder Gain (Clamp Negative to 0)",
        hint: "Ignore negative subtree gains with Math.max(0, gain).",
        approach: "Update global max with node.val + leftGain + rightGain; return node.val + max(leftGain, rightGain) to parent.",
        complexity: "Time: O(N) • Space: O(H)",
        code: `function maxPathSum(root) {
  let best = -Infinity;
  function dfs(node) {
    if (!node) return 0;
    const l = Math.max(0, dfs(node.left));
    const r = Math.max(0, dfs(node.right));
    best = Math.max(best, node.val + l + r);
    return node.val + Math.max(l, r);
  }
  dfs(root);
  return best;
}`
      }
    ]
  },
  {
    id: "topic-graphs",
    title: "8. Graphs (BFS, DFS, Topo Sort & Dijkstra)",
    description: "Connected components, cycle detection, topological ordering & shortest paths.",
    problems: [
      {
        id: "dsa-32",
        title: "Number of Islands",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Microsoft", "Flipkart"],
        pattern: "Grid DFS / BFS Flood Fill",
        hint: "Whenever you find a '1', increment count and sink all connected '1's to '0'.",
        approach: "Iterate grid; run DFS/BFS on unvisited land cells.",
        complexity: "Time: O(M·N) • Space: O(M·N)",
        code: `function numIslands(grid) {
  const R = grid.length, C = grid[0].length;
  let count = 0;
  function sink(r, c) {
    if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    sink(r+1,c); sink(r-1,c); sink(r,c+1); sink(r,c-1);
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (grid[r][c] === '1') { count++; sink(r, c); }
  return count;
}`
      },
      {
        id: "dsa-33",
        title: "Rotting Oranges",
        difficulty: "Medium",
        companies: ["Amazon", "Flipkart", "Microsoft"],
        pattern: "Multi-Source BFS",
        hint: "Enqueue ALL initially rotten oranges together at minute 0.",
        approach: "Run level-by-level BFS, rotting fresh neighbors and decrementing freshCount.",
        complexity: "Time: O(M·N) • Space: O(M·N)",
        code: `function orangesRotting(grid) {
  const R = grid.length, C = grid[0].length, q = [];
  let fresh = 0, mins = 0;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 2) q.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length && fresh > 0) {
    mins++;
    const len = q.length;
    for (let i = 0; i < len; i++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}`
      },
      {
        id: "dsa-34",
        title: "Course Schedule (Topological Sort)",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Atlassian", "Infosys"],
        pattern: "Kahn's BFS Topological Sort",
        hint: "Compute indegrees; start BFS with all courses having indegree 0.",
        approach: "If count of processed nodes equals numCourses, all courses can be finished (no cycle).",
        complexity: "Time: O(V + E) • Space: O(V + E)",
        code: `function canFinish(n, prerequisites) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let taken = 0;
  while (q.length) {
    const u = q.shift(); taken++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return taken === n;
}`
      },
      {
        id: "dsa-35",
        title: "Network Delay Time (Dijkstra's Shortest Path)",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Microsoft"],
        pattern: "Dijkstra's Algorithm",
        hint: "Relax outgoing edges greedily from the closest unsettled node.",
        approach: "Maintain dist[] initialized to Infinity except dist[k] = 0. Use a min-heap (or priority queue) to extract minimum distance node.",
        complexity: "Time: O(E log V) • Space: O(V + E)",
        code: `// Pseudocode / clean Dijkstra core
// dist[k] = 0; minHeap.push([0, k]);
// while (!minHeap.empty()) {
//   const [d, u] = minHeap.pop();
//   if (d > dist[u]) continue;
//   for (const [v, w] of adj[u]) {
//     if (d + w < dist[v]) { dist[v] = d + w; minHeap.push([dist[v], v]); }
//   }
// }`
      },
      {
        id: "dsa-36",
        title: "Word Ladder",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Goldman Sachs"],
        pattern: "Shortest Path Unweighted BFS",
        hint: "Each word is a node; try replacing each of the L characters with 'a'..'z' and check wordSet.",
        approach: "Standard BFS guarantees shortest transformation length. Delete visited words from wordSet immediately.",
        complexity: "Time: O(N · L²) • Space: O(N)",
        code: `function ladderLength(beginWord, endWord, wordList) {
  const set = new Set(wordList);
  if (!set.has(endWord)) return 0;
  const q = [[beginWord, 1]];
  while (q.length) {
    const [word, steps] = q.shift();
    if (word === endWord) return steps;
    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const next = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
        if (set.has(next)) { set.delete(next); q.push([next, steps + 1]); }
      }
    }
  }
  return 0;
}`
      }
    ]
  },
  {
    id: "topic-dp",
    title: "9. Dynamic Programming",
    description: "1D DP, 0/1 Knapsack, LCS, LIS & Grid/Stock DP.",
    problems: [
      {
        id: "dsa-37",
        title: "House Robber",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Infosys", "TCS"],
        pattern: "1D Linear DP",
        hint: "dp[i] = max(dp[i-1], nums[i] + dp[i-2]).",
        approach: "Only two previous states are needed, reducing space to O(1).",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x);
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}`
      },
      {
        id: "dsa-38",
        title: "Coin Change (Min Coins)",
        difficulty: "Medium",
        companies: ["Amazon", "Google", "Flipkart", "Goldman Sachs"],
        pattern: "Unbounded Knapsack",
        hint: "dp[a] = minimum coins needed to form amount a.",
        approach: "Initialize dp[0] = 0 and others to Infinity. For each amount a from 1..amount and coin c <= a, dp[a] = min(dp[a], 1 + dp[a - c]).",
        complexity: "Time: O(N · Amount) • Space: O(Amount)",
        code: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`
      },
      {
        id: "dsa-39",
        title: "Longest Increasing Subsequence (LIS)",
        difficulty: "Medium",
        companies: ["Google", "Microsoft", "Infosys", "Amazon"],
        pattern: "Patience Sorting + Binary Search",
        hint: "Maintain tails[] where tails[k] is the smallest ending element of an IS of length k+1.",
        approach: "For each num, binary search the first element >= num in tails[] and replace it (or push if larger than all).",
        complexity: "Time: O(N log N) • Space: O(N)",
        code: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1; else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
}`
      },
      {
        id: "dsa-40",
        title: "Longest Common Subsequence (LCS)",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Infosys"],
        pattern: "2D String DP",
        hint: "If s1[i] === s2[j], 1 + dp[i-1][j-1]; else max(dp[i-1][j], dp[i][j-1]).",
        approach: "Standard 2D table of size (m+1) x (n+1), or 1D rolling row.",
        complexity: "Time: O(M · N) • Space: O(N)",
        code: `function longestCommonSubsequence(a, b) {
  let prev = Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const curr = Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      curr[j] = a[i-1] === b[j-1] ? 1 + prev[j-1] : Math.max(prev[j], curr[j-1]);
    }
    prev = curr;
  }
  return prev[b.length];
}`
      },
      {
        id: "dsa-41",
        title: "Edit Distance (Levenshtein)",
        difficulty: "Hard",
        companies: ["Google", "Amazon", "Goldman Sachs"],
        pattern: "2D String DP",
        hint: "Choose minimum of Insert, Delete, or Replace when characters differ.",
        approach: "Base cases dp[i][0] = i, dp[0][j] = j. If equal take dp[i-1][j-1], else 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).",
        complexity: "Time: O(M · N) • Space: O(M · N)",
        code: `function minDistance(w1, w2) {
  const m = w1.length, n = w2.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = w1[i-1] === w2[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}`
      }
    ]
  },
  {
    id: "topic-greedy-heap",
    title: "10. Greedy, Heaps & Tries",
    description: "Activity selection, top-K elements, median stream & prefix tries.",
    problems: [
      {
        id: "dsa-42",
        title: "Jump Game",
        difficulty: "Medium",
        companies: ["Amazon", "Microsoft", "Flipkart"],
        pattern: "Greedy Max Reach",
        hint: "Track the farthest index reachable so far.",
        approach: "If at any index i > maxReach, return false. Otherwise update maxReach = max(maxReach, i + nums[i]).",
        complexity: "Time: O(N) • Space: O(1)",
        code: `function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}`
      },
      {
        id: "dsa-43",
        title: "N Meetings in One Room / Activity Selection",
        difficulty: "Easy",
        companies: ["Flipkart", "Infosys", "TCS"],
        pattern: "Sort by End Time (Greedy)",
        hint: "Finishing earliest leaves maximum room for subsequent meetings.",
        approach: "Sort intervals by end time ascending; greedily pick each meeting whose start > lastEnd.",
        complexity: "Time: O(N log N) • Space: O(N)",
        code: `function maxMeetings(start, end) {
  const arr = start.map((s, i) => [s, end[i]]).sort((a, b) => a[1] - b[1]);
  let count = 0, lastEnd = -1;
  for (const [s, e] of arr) {
    if (s > lastEnd) { count++; lastEnd = e; }
  }
  return count;
}`
      },
      {
        id: "dsa-44",
        title: "Kth Largest Element in an Array",
        difficulty: "Medium",
        companies: ["Amazon", "Atlassian", "Google"],
        pattern: "Min-Heap of Size K / Quickselect",
        hint: "Maintain a min-heap of size K; top of heap is the Kth largest.",
        approach: "Push elements into min-heap and pop whenever size > k (O(N log K)), or use randomized Quickselect (O(N) average).",
        complexity: "Time: O(N log K) • Space: O(K)",
        code: `// Quickselect O(N) average:
function findKthLargest(nums, k) {
  const target = nums.length - k;
  function select(l, r) {
    const pivot = nums[r]; let p = l;
    for (let i = l; i < r; i++) {
      if (nums[i] <= pivot) { [nums[p], nums[i]] = [nums[i], nums[p]]; p++; }
    }
    [nums[p], nums[r]] = [nums[r], nums[p]];
    if (p === target) return nums[p];
    return p < target ? select(p + 1, r) : select(l, p - 1);
  }
  return select(0, nums.length - 1);
}`
      },
      {
        id: "dsa-45",
        title: "Implement Trie (Prefix Tree)",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Atlassian", "Microsoft"],
        pattern: "Prefix Tree Nodes",
        hint: "Each node holds a children map and an isEnd boolean flag.",
        approach: "Walk character by character for insert, search (requires isEnd), and startsWith.",
        complexity: "Time: O(L) per op • Space: O(Total Chars)",
        code: `class Trie {
  constructor() { this.root = { next: {}, end: false }; }
  insert(word) {
    let cur = this.root;
    for (const c of word) cur = cur.next[c] || (cur.next[c] = { next: {}, end: false });
    cur.end = true;
  }
  search(word) {
    let cur = this.root;
    for (const c of word) { if (!cur.next[c]) return false; cur = cur.next[c]; }
    return cur.end;
  }
  startsWith(prefix) {
    let cur = this.root;
    for (const c of prefix) { if (!cur.next[c]) return false; cur = cur.next[c]; }
    return true;
  }
}`
      }
    ]
  }
];
