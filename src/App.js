import { useState, useEffect } from "react";

const PROBLEMS = [
  // Arrays & Hashing
  {
    id: 1,
    name: "Contains Duplicate",
    topic: "Arrays & Hashing",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/contains-duplicate/",
    note: "HashMap basics. Can you do it in O(n)?",
  },
  {
    id: 2,
    name: "Valid Anagram",
    topic: "Arrays & Hashing",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/valid-anagram/",
    note: "Count characters. Think frequency maps.",
  },
  {
    id: 3,
    name: "Two Sum",
    topic: "Arrays & Hashing",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/two-sum/",
    note: "Classic. One pass with a hashmap.",
  },
  {
    id: 4,
    name: "Group Anagrams",
    topic: "Arrays & Hashing",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/group-anagrams/",
    note: "Sort each word as key. Group by that key.",
  },
  {
    id: 5,
    name: "Top K Frequent Elements",
    topic: "Arrays & Hashing",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/top-k-frequent-elements/",
    note: "Heap or bucket sort. Know both.",
  },
  {
    id: 6,
    name: "Product of Array Except Self",
    topic: "Arrays & Hashing",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/product-of-array-except-self/",
    note: "Amazon favourite. Prefix + suffix product. No division allowed.",
  },
  {
    id: 7,
    name: "Encode and Decode Strings",
    topic: "Arrays & Hashing",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/encode-and-decode-strings/",
    note: "Use length + delimiter encoding.",
  },
  {
    id: 8,
    name: "Longest Consecutive Sequence",
    topic: "Arrays & Hashing",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-consecutive-sequence/",
    note: "HashSet. Only start counting from sequence starts.",
  },
  // Two Pointers
  {
    id: 9,
    name: "Valid Palindrome",
    topic: "Two Pointers",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/valid-palindrome/",
    note: "Left and right pointers, skip non-alphanumeric.",
  },
  {
    id: 10,
    name: "Two Sum II",
    topic: "Two Pointers",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    note: "Sorted array = two pointers. No extra space needed.",
  },
  {
    id: 11,
    name: "3Sum",
    topic: "Two Pointers",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/3sum/",
    note: "Sort, fix one, two-pointer the rest. Skip duplicates carefully.",
  },
  {
    id: 12,
    name: "Container With Most Water",
    topic: "Two Pointers",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/container-with-most-water/",
    note: "Move the shorter wall inward every step.",
  },
  {
    id: 13,
    name: "Trapping Rain Water",
    topic: "Two Pointers",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/trapping-rain-water/",
    note: "Classic Hard. Take your time. maxLeft and maxRight pointers.",
  },
  // Sliding Window
  {
    id: 14,
    name: "Best Time to Buy and Sell Stock",
    topic: "Sliding Window",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    note: "Track min price seen so far. Update max profit each step.",
  },
  {
    id: 15,
    name: "Longest Substring Without Repeating Characters",
    topic: "Sliding Window",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    note: "Sliding window + set. Shrink when duplicate found.",
  },
  {
    id: 16,
    name: "Longest Repeating Character Replacement",
    topic: "Sliding Window",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    note: "Key insight: window size - max freq <= k.",
  },
  {
    id: 17,
    name: "Permutation in String",
    topic: "Sliding Window",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/permutation-in-string/",
    note: "Fixed window of size len(s1). Compare freq maps.",
  },
  {
    id: 18,
    name: "Minimum Window Substring",
    topic: "Sliding Window",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/minimum-window-substring/",
    note: "Variable window. Use 'have' and 'need' counters.",
  },
  {
    id: 19,
    name: "Sliding Window Maximum",
    topic: "Sliding Window",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/sliding-window-maximum/",
    note: "Monotonic deque. Pop elements smaller than current from back.",
  },
  // Binary Search
  {
    id: 20,
    name: "Binary Search",
    topic: "Binary Search",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/binary-search/",
    note: "Template: lo=0, hi=n-1, mid=lo+(hi-lo)//2.",
  },
  {
    id: 21,
    name: "Search a 2D Matrix",
    topic: "Binary Search",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/search-a-2d-matrix/",
    note: "Treat matrix as flat array. Map index to row/col.",
  },
  {
    id: 22,
    name: "Koko Eating Bananas",
    topic: "Binary Search",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/koko-eating-bananas/",
    note: "Binary search on the answer (rate), not the array.",
  },
  {
    id: 23,
    name: "Find Minimum in Rotated Sorted Array",
    topic: "Binary Search",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    note: "Decide which half is sorted, pivot is in the unsorted half.",
  },
  {
    id: 24,
    name: "Search in Rotated Sorted Array",
    topic: "Binary Search",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    note: "Same idea — figure out sorted half, then narrow.",
  },
  {
    id: 25,
    name: "Time Based Key-Value Store",
    topic: "Binary Search",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/time-based-key-value-store/",
    note: "Binary search on timestamps list per key.",
  },
  // Stack
  {
    id: 26,
    name: "Valid Parentheses",
    topic: "Stack",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/valid-parentheses/",
    note: "Push open, pop and match on close.",
  },
  {
    id: 27,
    name: "Min Stack",
    topic: "Stack",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/min-stack/",
    note: "Store (val, current_min) pairs.",
  },
  {
    id: 28,
    name: "Evaluate Reverse Polish Notation",
    topic: "Stack",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    note: "Stack of numbers, pop two on operator.",
  },
  {
    id: 29,
    name: "Generate Parentheses",
    topic: "Stack",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/generate-parentheses/",
    note: "Backtracking. Only add open if open<n, close if close<open.",
  },
  {
    id: 30,
    name: "Daily Temperatures",
    topic: "Stack",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/daily-temperatures/",
    note: "Monotonic decreasing stack. Pop when warmer day found.",
  },
  {
    id: 31,
    name: "Car Fleet",
    topic: "Stack",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/car-fleet/",
    note: "Sort by position desc. Stack of arrival times.",
  },
  {
    id: 32,
    name: "Largest Rectangle in Histogram",
    topic: "Stack",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    note: "Monotonic increasing stack. Very hard — take your time.",
  },
  // Linked List
  {
    id: 33,
    name: "Reverse Linked List",
    topic: "Linked List",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/reverse-linked-list/",
    note: "prev, curr, next. Draw this out.",
  },
  {
    id: 34,
    name: "Merge Two Sorted Lists",
    topic: "Linked List",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/merge-two-sorted-lists/",
    note: "Dummy head trick. Compare and attach.",
  },
  {
    id: 35,
    name: "Linked List Cycle",
    topic: "Linked List",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/linked-list-cycle/",
    note: "Fast/slow pointer. They meet iff cycle exists.",
  },
  {
    id: 36,
    name: "Reorder List",
    topic: "Linked List",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/reorder-list/",
    note: "Find mid, reverse second half, merge.",
  },
  {
    id: 37,
    name: "Remove Nth Node From End",
    topic: "Linked List",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    note: "Two pointers n apart. One pass.",
  },
  {
    id: 38,
    name: "Copy List with Random Pointer",
    topic: "Linked List",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/copy-list-with-random-pointer/",
    note: "HashMap old→new node. Two passes.",
  },
  {
    id: 39,
    name: "Add Two Numbers",
    topic: "Linked List",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/add-two-numbers/",
    note: "Simulate addition with carry. Watch the edge cases.",
  },
  {
    id: 40,
    name: "LRU Cache",
    topic: "Linked List",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/lru-cache/",
    note: "Amazon's all-time fav. HashMap + doubly linked list.",
  },
  {
    id: 41,
    name: "Merge K Sorted Lists",
    topic: "Linked List",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/merge-k-sorted-lists/",
    note: "Min heap of (val, node). Pop and push next.",
  },
  {
    id: 42,
    name: "Reverse Nodes in K-Group",
    topic: "Linked List",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    note: "Reverse in chunks. Reconnect carefully.",
  },
  // Trees
  {
    id: 43,
    name: "Invert Binary Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/invert-binary-tree/",
    note: "Swap children recursively. 4 lines of code.",
  },
  {
    id: 44,
    name: "Maximum Depth of Binary Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    note: "1 + max(left depth, right depth).",
  },
  {
    id: 45,
    name: "Diameter of Binary Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/diameter-of-binary-tree/",
    note: "Max of left height + right height at each node.",
  },
  {
    id: 46,
    name: "Balanced Binary Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/balanced-binary-tree/",
    note: "Return -1 if unbalanced, height otherwise.",
  },
  {
    id: 47,
    name: "Same Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/same-tree/",
    note: "Recurse on both trees simultaneously.",
  },
  {
    id: 48,
    name: "Subtree of Another Tree",
    topic: "Trees",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/subtree-of-another-tree/",
    note: "isSameTree at every node of the root tree.",
  },
  {
    id: 49,
    name: "Lowest Common Ancestor of BST",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    note: "Use BST property: go left if both < root, right if both > root.",
  },
  {
    id: 50,
    name: "Binary Tree Level Order Traversal",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    note: "BFS with a queue. Process level by level.",
  },
  {
    id: 51,
    name: "Binary Tree Right Side View",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/binary-tree-right-side-view/",
    note: "BFS, take last node of each level.",
  },
  {
    id: 52,
    name: "Count Good Nodes in Binary Tree",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
    note: "Pass max seen so far down. Count if node >= max.",
  },
  {
    id: 53,
    name: "Validate Binary Search Tree",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/validate-binary-search-tree/",
    note: "Pass min and max bounds down the tree.",
  },
  {
    id: 54,
    name: "Kth Smallest Element in BST",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    note: "Inorder traversal gives sorted order in BST.",
  },
  {
    id: 55,
    name: "Construct Tree from Preorder and Inorder",
    topic: "Trees",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    note: "First of preorder = root. Find in inorder to split left/right.",
  },
  {
    id: 56,
    name: "Binary Tree Maximum Path Sum",
    topic: "Trees",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    note: "Hard. Track global max. Each node returns max single-branch sum.",
  },
  {
    id: 57,
    name: "Serialize and Deserialize Binary Tree",
    topic: "Trees",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    note: "BFS encode with nulls. Decode with a queue.",
  },
  // Heap
  {
    id: 58,
    name: "Kth Largest Element in a Stream",
    topic: "Heap",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    note: "Min heap of size k. Top = kth largest.",
  },
  {
    id: 59,
    name: "Last Stone Weight",
    topic: "Heap",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/last-stone-weight/",
    note: "Max heap. Smash top two each round.",
  },
  {
    id: 60,
    name: "K Closest Points to Origin",
    topic: "Heap",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/k-closest-points-to-origin/",
    note: "Min heap by distance. Or max heap of size k.",
  },
  {
    id: 61,
    name: "Kth Largest Element in an Array",
    topic: "Heap",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    note: "Min heap size k OR quickselect O(n) avg.",
  },
  {
    id: 62,
    name: "Task Scheduler",
    topic: "Heap",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/task-scheduler/",
    note: "Max heap + cooldown queue. Greedy simulation.",
  },
  {
    id: 63,
    name: "Design Twitter",
    topic: "Heap",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/design-twitter/",
    note: "Merge k sorted lists of tweets with a heap.",
  },
  {
    id: 64,
    name: "Find Median from Data Stream",
    topic: "Heap",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/find-median-from-data-stream/",
    note: "Two heaps: max-heap left, min-heap right. Balance them.",
  },
  // Graphs
  {
    id: 65,
    name: "Number of Islands",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/number-of-islands/",
    note: "DFS/BFS from each unvisited '1'. Sink visited cells.",
  },
  {
    id: 66,
    name: "Clone Graph",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/clone-graph/",
    note: "HashMap old→clone. BFS/DFS to populate neighbors.",
  },
  {
    id: 67,
    name: "Max Area of Island",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/max-area-of-island/",
    note: "DFS returns area. Track max across all islands.",
  },
  {
    id: 68,
    name: "Pacific Atlantic Water Flow",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    note: "Reverse flow — BFS from ocean edges inward.",
  },
  {
    id: 69,
    name: "Surrounded Regions",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/surrounded-regions/",
    note: "Mark border-connected O's safe. Flip the rest.",
  },
  {
    id: 70,
    name: "Rotting Oranges",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/rotting-oranges/",
    note: "Multi-source BFS from all rotten oranges at once.",
  },
  {
    id: 71,
    name: "Walls and Gates",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/walls-and-gates/",
    note: "Multi-source BFS from gates. Fill distances.",
  },
  {
    id: 72,
    name: "Course Schedule",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/course-schedule/",
    note: "Cycle detection in directed graph. DFS with 3-state coloring.",
  },
  {
    id: 73,
    name: "Course Schedule II",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/course-schedule-ii/",
    note: "Topological sort. Kahn's algo or DFS postorder.",
  },
  {
    id: 74,
    name: "Redundant Connection",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/redundant-connection/",
    note: "Union-Find. Edge that unions already-connected nodes = answer.",
  },
  {
    id: 75,
    name: "Word Ladder",
    topic: "Graphs",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/word-ladder/",
    note: "BFS. Precompute wildcard patterns for neighbors.",
  },
  // DP 1D
  {
    id: 76,
    name: "Climbing Stairs",
    topic: "1D DP",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/climbing-stairs/",
    note: "Fibonacci in disguise. dp[i] = dp[i-1] + dp[i-2].",
  },
  {
    id: 77,
    name: "Min Cost Climbing Stairs",
    topic: "1D DP",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/min-cost-climbing-stairs/",
    note: "dp[i] = cost[i] + min(dp[i-1], dp[i-2]).",
  },
  {
    id: 78,
    name: "House Robber",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/house-robber/",
    note: "dp[i] = max(dp[i-1], dp[i-2] + nums[i]).",
  },
  {
    id: 79,
    name: "House Robber II",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/house-robber-ii/",
    note: "Run House Robber twice: [0..n-2] and [1..n-1]. Take max.",
  },
  {
    id: 80,
    name: "Longest Palindromic Substring",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-palindromic-substring/",
    note: "Expand around center for each character.",
  },
  {
    id: 81,
    name: "Palindromic Substrings",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/palindromic-substrings/",
    note: "Same expand idea, count all palindromes.",
  },
  {
    id: 82,
    name: "Decode Ways",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/decode-ways/",
    note: "dp[i] = ways to decode s[:i]. Watch for leading zeros.",
  },
  {
    id: 83,
    name: "Coin Change",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/coin-change/",
    note: "dp[i] = min coins for amount i. Bottom-up.",
  },
  {
    id: 84,
    name: "Maximum Product Subarray",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/maximum-product-subarray/",
    note: "Track both max and min (negatives flip signs).",
  },
  {
    id: 85,
    name: "Word Break",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/word-break/",
    note: "dp[i] = can we break s[:i]? Check all j<i.",
  },
  {
    id: 86,
    name: "Longest Increasing Subsequence",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-increasing-subsequence/",
    note: "O(n²) DP or O(n log n) patience sort.",
  },
  {
    id: 87,
    name: "Partition Equal Subset Sum",
    topic: "1D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/partition-equal-subset-sum/",
    note: "0/1 knapsack. Can we reach sum/2?",
  },
  // DP 2D
  {
    id: 88,
    name: "Unique Paths",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/unique-paths/",
    note: "dp[i][j] = dp[i-1][j] + dp[i][j-1].",
  },
  {
    id: 89,
    name: "Longest Common Subsequence",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-common-subsequence/",
    note: "Classic 2D DP. Draw the grid.",
  },
  {
    id: 90,
    name: "Best Time to Buy Sell Stock with Cooldown",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    note: "States: holding, sold, cooldown. Transition between them.",
  },
  {
    id: 91,
    name: "Coin Change II",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/coin-change-ii/",
    note: "Unbounded knapsack. dp[coin][amount].",
  },
  {
    id: 92,
    name: "Target Sum",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/target-sum/",
    note: "DFS with memo, or subset sum DP.",
  },
  {
    id: 93,
    name: "Interleaving String",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/interleaving-string/",
    note: "dp[i][j] = can s1[:i] and s2[:j] interleave to s3[:i+j].",
  },
  {
    id: 94,
    name: "Edit Distance",
    topic: "2D DP",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/edit-distance/",
    note: "Top Amazon problem. 3 operations: insert, delete, replace.",
  },
  {
    id: 95,
    name: "Distinct Subsequences",
    topic: "2D DP",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/distinct-subsequences/",
    note: "dp[i][j] = ways t[:j] appears in s[:i].",
  },
  {
    id: 96,
    name: "Burst Balloons",
    topic: "2D DP",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/burst-balloons/",
    note: "Interval DP. Think last balloon to burst, not first.",
  },
  // Greedy
  {
    id: 97,
    name: "Maximum Subarray",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/maximum-subarray/",
    note: "Kadane's algorithm. Reset sum if it goes negative.",
  },
  {
    id: 98,
    name: "Jump Game",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/jump-game/",
    note: "Track max reachable index. Greedy.",
  },
  {
    id: 99,
    name: "Jump Game II",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/jump-game-ii/",
    note: "BFS levels = jumps. Expand frontier greedily.",
  },
  {
    id: 100,
    name: "Gas Station",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/gas-station/",
    note: "If total gas >= total cost, solution exists. Find start point.",
  },
  {
    id: 101,
    name: "Hand of Straights",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/hand-of-straights/",
    note: "Sort + greedy consume from smallest. Use ordered map.",
  },
  {
    id: 102,
    name: "Merge Triplets to Form Target Triplet",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
    note: "Only use triplets where all values <= target values.",
  },
  {
    id: 103,
    name: "Partition Labels",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/partition-labels/",
    note: "Last occurrence of each char. Extend partition greedily.",
  },
  {
    id: 104,
    name: "Valid Parenthesis String",
    topic: "Greedy",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/valid-parenthesis-string/",
    note: "Track min and max open count range.",
  },
  // Intervals
  {
    id: 105,
    name: "Insert Interval",
    topic: "Intervals",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/insert-interval/",
    note: "3 phases: before, merge overlap, after.",
  },
  {
    id: 106,
    name: "Merge Intervals",
    topic: "Intervals",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/merge-intervals/",
    note: "Sort by start. Merge if overlap.",
  },
  {
    id: 107,
    name: "Non Overlapping Intervals",
    topic: "Intervals",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/non-overlapping-intervals/",
    note: "Greedy. Remove interval with larger end when overlap.",
  },
  {
    id: 108,
    name: "Meeting Rooms",
    topic: "Intervals",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/meeting-rooms/",
    note: "Sort by start. Any overlap? Return false.",
  },
  {
    id: 109,
    name: "Meeting Rooms II",
    topic: "Intervals",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/meeting-rooms-ii/",
    note: "Min heap of end times. Size = rooms needed.",
  },
  {
    id: 110,
    name: "Minimum Interval to Include Each Query",
    topic: "Intervals",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
    note: "Sort intervals + queries. Min heap by interval size.",
  },
  // Backtracking
  {
    id: 111,
    name: "Subsets",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/subsets/",
    note: "Include or exclude each element. Draw decision tree.",
  },
  {
    id: 112,
    name: "Combination Sum",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/combination-sum/",
    note: "Reuse elements. Backtrack when sum > target.",
  },
  {
    id: 113,
    name: "Permutations",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/permutations/",
    note: "Swap approach or used[] array.",
  },
  {
    id: 114,
    name: "Subsets II",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/subsets-ii/",
    note: "Sort. Skip duplicates at same recursion level.",
  },
  {
    id: 115,
    name: "Combination Sum II",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/combination-sum-ii/",
    note: "Sort + skip same element at same level.",
  },
  {
    id: 116,
    name: "Word Search",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/word-search/",
    note: "DFS from each cell. Mark visited, unmark on backtrack.",
  },
  {
    id: 117,
    name: "Palindrome Partitioning",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/palindrome-partitioning/",
    note: "Try all prefixes that are palindromes. Recurse on rest.",
  },
  {
    id: 118,
    name: "Letter Combinations of a Phone Number",
    topic: "Backtracking",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    note: "Map digits to letters. BFS or backtracking.",
  },
  {
    id: 119,
    name: "N-Queens",
    topic: "Backtracking",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/n-queens/",
    note: "Track cols, diagonals. Place queen row by row.",
  },
  // Trie
  {
    id: 120,
    name: "Implement Trie",
    topic: "Trie",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
    note: "TrieNode with children dict and isEnd flag.",
  },
  {
    id: 121,
    name: "Design Add and Search Words Data Structure",
    topic: "Trie",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    note: "Trie + DFS for wildcard '.' matching.",
  },
  {
    id: 122,
    name: "Word Search II",
    topic: "Trie",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/word-search-ii/",
    note: "Build trie of words. DFS on board matching trie.",
  },
  // Graphs Advanced
  {
    id: 123,
    name: "Reconstruct Itinerary",
    topic: "Graphs",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/reconstruct-itinerary/",
    note: "Hierholzer's algorithm. Eulerian path.",
  },
  {
    id: 124,
    name: "Min Cost to Connect All Points",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    note: "Prim's or Kruskal's MST. Manhattan distance as edge weight.",
  },
  {
    id: 125,
    name: "Network Delay Time",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/network-delay-time/",
    note: "Dijkstra's from source. Return max dist.",
  },
  {
    id: 126,
    name: "Swim in Rising Water",
    topic: "Graphs",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/swim-in-rising-water/",
    note: "Dijkstra's where cost = max elevation on path.",
  },
  {
    id: 127,
    name: "Alien Dictionary",
    topic: "Graphs",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/alien-dictionary/",
    note: "Build graph from adjacent word pairs. Topological sort.",
  },
  {
    id: 128,
    name: "Graph Valid Tree",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/graph-valid-tree/",
    note: "n-1 edges + no cycle = valid tree. Union-Find.",
  },
  {
    id: 129,
    name: "Number of Connected Components in Graph",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    note: "Union-Find or DFS count of components.",
  },
  // Math & Bit Manip
  {
    id: 130,
    name: "Rotate Image",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/rotate-image/",
    note: "Transpose then reverse each row.",
  },
  {
    id: 131,
    name: "Spiral Matrix",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/spiral-matrix/",
    note: "Track boundaries: top, bottom, left, right.",
  },
  {
    id: 132,
    name: "Set Matrix Zeroes",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/set-matrix-zeroes/",
    note: "Use first row/col as markers. O(1) space.",
  },
  {
    id: 133,
    name: "Happy Number",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/happy-number/",
    note: "Fast/slow pointer on the digit-square sequence.",
  },
  {
    id: 134,
    name: "Plus One",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/plus-one/",
    note: "Handle carry from end. Watch all-9s case.",
  },
  {
    id: 135,
    name: "Pow(x, n)",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/powx-n/",
    note: "Fast exponentiation: x^n = x^(n/2) * x^(n/2).",
  },
  {
    id: 136,
    name: "Multiply Strings",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/multiply-strings/",
    note: "Simulate grade school multiplication with arrays.",
  },
  {
    id: 137,
    name: "Detect Squares",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/count-squares/",
    note: "HashMap of points. For each diagonal, find the other two.",
  },
  {
    id: 138,
    name: "Single Number",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/single-number/",
    note: "XOR all numbers. Duplicates cancel out.",
  },
  {
    id: 139,
    name: "Number of 1 Bits",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/number-of-1-bits/",
    note: "n & (n-1) removes lowest set bit. Count iterations.",
  },
  {
    id: 140,
    name: "Counting Bits",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/counting-bits/",
    note: "dp[i] = dp[i>>1] + (i&1).",
  },
  {
    id: 141,
    name: "Reverse Bits",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/reverse-bits/",
    note: "Shift result left, add LSB of n, shift n right.",
  },
  {
    id: 142,
    name: "Missing Number",
    topic: "Math & Bit",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/missing-number/",
    note: "XOR all indices and values. Or use sum formula.",
  },
  {
    id: 143,
    name: "Sum of Two Integers",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/sum-of-two-integers/",
    note: "XOR = sum without carry. AND<<1 = carry. Repeat.",
  },
  {
    id: 144,
    name: "Reverse Integer",
    topic: "Math & Bit",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/reverse-integer/",
    note: "Pop digits with %10. Check overflow before pushing.",
  },
  // Advanced Graphs
  {
    id: 145,
    name: "Maximum Flow / Cheapest Flights Within K Stops",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    note: "Bellman-Ford with k+1 relaxations.",
  },
  // Final stretch - mixed hard
  {
    id: 146,
    name: "Find Median from Data Stream",
    topic: "Heap",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/find-median-from-data-stream/",
    note: "Two heaps. Already seen — now try without hints.",
  },
  {
    id: 147,
    name: "Binary Tree Maximum Path Sum",
    topic: "Trees",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    note: "Already seen — redo without looking. Global max variable.",
  },
  {
    id: 148,
    name: "Regular Expression Matching",
    topic: "2D DP",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/regular-expression-matching/",
    note: "dp[i][j] = does s[:i] match p[:j]. Tricky '*' case.",
  },
  {
    id: 149,
    name: "Trapping Rain Water",
    topic: "Two Pointers",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/trapping-rain-water/",
    note: "Already seen — redo from memory. Max left, max right pointers.",
  },
  {
    id: 150,
    name: "Median of Two Sorted Arrays",
    topic: "Binary Search",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    note: "Binary search on partition. The final boss. You made it.",
  },
];

const DIFF_STYLE = {
  Easy: {
    color: "#4ade80",
    bg: "rgba(74,222,128,0.08)",
    border: "rgba(74,222,128,0.2)",
  },
  Medium: {
    color: "#fb923c",
    bg: "rgba(251,146,60,0.08)",
    border: "rgba(251,146,60,0.2)",
  },
  Hard: {
    color: "#f87171",
    bg: "rgba(248,113,113,0.08)",
    border: "rgba(248,113,113,0.2)",
  },
};

const TOPICS = [...new Set(PROBLEMS.map((p) => p.topic))];

export default function App() {
  const [done, setDone] = useState({});
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [view, setView] = useState("list"); // list | streak

  useEffect(() => {
    try {
      const s = localStorage.getItem("nc150_v2");
      if (s) setDone(JSON.parse(s));
    } catch {}
  }, []);

  const toggle = (id) => {
    const u = {
      ...done,
      [id]: done[id] ? null : new Date().toISOString().slice(0, 10),
    };
    setDone(u);
    try {
      localStorage.setItem("nc150_v2", JSON.stringify(u));
    } catch {}
  };

  const solvedIds = Object.keys(done).filter((k) => done[k]);
  const totalSolved = solvedIds.length;

  // streak calc
  const getStreak = () => {
    const dates = [...new Set(solvedIds.map((k) => done[k]))].sort();
    if (!dates.length) return 0;
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .slice(0, 10);
    if (!dates.includes(today) && !dates.includes(yesterday)) return 0;
    let streak = 0;
    let cur = new Date(today);
    while (true) {
      const d = cur.toISOString().slice(0, 10);
      if (dates.includes(d)) {
        streak++;
        cur = new Date(cur - 86400000);
      } else break;
    }
    return streak;
  };

  const streak = getStreak();

  const todaySolved = solvedIds.filter(
    (k) => done[k] === new Date().toISOString().slice(0, 10),
  ).length;

  const filtered = PROBLEMS.filter((p) => {
    const matchTopic = filter === "All" || p.topic === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchTopic && matchSearch;
  });

  const pct = Math.round((totalSolved / 150) * 100);

  const getMessage = () => {
    if (streak === 0)
      return "Start your streak today. One problem. That's all.";
    if (streak === 1)
      return "Day 1 done. Show up tomorrow. That's the whole game.";
    if (streak < 7)
      return `${streak} days straight. The discipline muscle is growing.`;
    if (streak < 14)
      return `${streak} days. You're consistent now. This is a habit.`;
    if (streak < 30)
      return `${streak} day streak. Amazon won't know what hit it.`;
    return `${streak} days. Absolute unit. 🏆`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080b14",
        color: "#e2e8f0",
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* TOP BAR */}
      <div
        style={{
          background: "#0c1120",
          borderBottom: "1px solid #1a2234",
          padding: "20px 20px 0",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 4,
              color: "#4f6ef7",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            DSA PREPARATION
          </div>
          <div
            style={{
              fontSize: "clamp(18px,4vw,26px)",
              fontWeight: 800,
              color: "#f1f5f9",
              marginBottom: 2,
            }}
          >
            NeetCode 150 — Daily 1 Problem Tracker
          </div>
          <div style={{ fontSize: 12, color: "#4a5568", marginBottom: 20 }}>
            One problem a day. No excuses. Build the discipline muscle.
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 20,
              flexWrap: "wrap",
            }}
          >
            {[
              {
                label: "Solved",
                value: `${totalSolved}/150`,
                color: "#4f6ef7",
              },
              {
                label: "Streak",
                value: `${streak} 🔥`,
                color: streak >= 7 ? "#f59e0b" : "#4f6ef7",
              },
              {
                label: "Today",
                value: todaySolved > 0 ? "✓ Done" : "Pending",
                color: todaySolved > 0 ? "#4ade80" : "#f87171",
              },
              { label: "Progress", value: `${pct}%`, color: "#4f6ef7" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "#0f1929",
                  border: "1px solid #1a2234",
                  borderRadius: 8,
                  padding: "10px 16px",
                  textAlign: "center",
                  minWidth: 80,
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#4a5568",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div
            style={{
              background: "#1a2234",
              borderRadius: 4,
              height: 4,
              marginBottom: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 4,
                background: "linear-gradient(90deg, #4f6ef7, #7c3aed)",
                width: `${pct}%`,
                transition: "width 0.4s ease",
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 4 }}>
            {getMessage()}
          </div>

          {/* Tab nav */}
          <div style={{ display: "flex", gap: 0, marginTop: 16 }}>
            {["list", "streak"].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "10px 20px",
                  fontSize: 12,
                  fontFamily: "inherit",
                  color: view === v ? "#4f6ef7" : "#4a5568",
                  borderBottom: `2px solid ${view === v ? "#4f6ef7" : "transparent"}`,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  transition: "all 0.2s",
                }}
              >
                {v === "list" ? "Problem List" : "Streak Calendar"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px 16px" }}>
        {view === "streak" ? (
          <StreakView done={done} />
        ) : (
          <>
            {/* Filters */}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginBottom: 12,
                overflowX: "auto",
                paddingBottom: 4,
              }}
            >
              {["All", ...TOPICS].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  style={{
                    flexShrink: 0,
                    background:
                      filter === t
                        ? "rgba(79,110,247,0.15)"
                        : "rgba(15,25,41,0.8)",
                    border: `1px solid ${filter === t ? "#4f6ef7" : "#1a2234"}`,
                    borderRadius: 6,
                    padding: "5px 12px",
                    cursor: "pointer",
                    color: filter === t ? "#818cf8" : "#4a5568",
                    fontSize: 11,
                    fontFamily: "inherit",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Search */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems..."
              style={{
                width: "100%",
                background: "#0c1120",
                border: "1px solid #1a2234",
                borderRadius: 8,
                padding: "10px 14px",
                color: "#e2e8f0",
                fontSize: 13,
                fontFamily: "inherit",
                marginBottom: 14,
                boxSizing: "border-box",
                outline: "none",
              }}
            />

            <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 10 }}>
              {filtered.filter((p) => done[p.id]).length}/{filtered.length}{" "}
              shown · click to expand
            </div>

            {/* Problem list */}
            {filtered.map((p) => {
              const isDone = !!done[p.id];
              const isOpen = expandedId === p.id;
              const ds = DIFF_STYLE[p.difficulty];
              return (
                <div
                  key={p.id}
                  style={{
                    background: isDone ? "rgba(74,222,128,0.04)" : "#0c1120",
                    border: `1px solid ${isDone ? "rgba(74,222,128,0.15)" : "#1a2234"}`,
                    borderRadius: 8,
                    marginBottom: 6,
                    overflow: "hidden",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "11px 14px",
                      cursor: "pointer",
                    }}
                    onClick={() => setExpandedId(isOpen ? null : p.id)}
                  >
                    {/* Checkbox */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(p.id);
                      }}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 5,
                        flexShrink: 0,
                        background: isDone ? "#16a34a" : "transparent",
                        border: `2px solid ${isDone ? "#16a34a" : "#2a3a54"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {isDone && (
                        <span
                          style={{
                            color: "white",
                            fontSize: 13,
                            fontWeight: 900,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </div>

                    {/* Problem number */}
                    <span
                      style={{
                        fontSize: 11,
                        color: "#2a3a54",
                        flexShrink: 0,
                        minWidth: 26,
                      }}
                    >
                      #{p.id}
                    </span>

                    {/* Name */}
                    <span
                      style={{
                        flex: 1,
                        fontSize: 13,
                        fontWeight: 600,
                        color: isDone ? "#86efac" : "#cbd5e1",
                        textDecoration: isDone ? "line-through" : "none",
                        opacity: isDone ? 0.65 : 1,
                      }}
                    >
                      {p.name}
                    </span>

                    {/* Tags */}
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        alignItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          padding: "2px 7px",
                          borderRadius: 4,
                          background: ds.bg,
                          color: ds.color,
                          border: `1px solid ${ds.border}`,
                          fontWeight: 700,
                        }}
                      >
                        {p.difficulty}
                      </span>
                      <span style={{ fontSize: 11, color: "#2a3a54" }}>
                        {isOpen ? "▲" : "▼"}
                      </span>
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        padding: "0 14px 14px",
                        borderTop: "1px solid #1a2234",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 10,
                          color: "#4f6ef7",
                          textTransform: "uppercase",
                          letterSpacing: 2,
                          margin: "10px 0 6px",
                        }}
                      >
                        {p.topic}
                      </div>
                      <div
                        style={{
                          background: "rgba(251,191,36,0.06)",
                          border: "1px solid rgba(251,191,36,0.12)",
                          borderRadius: 6,
                          padding: "9px 12px",
                          fontSize: 12,
                          color: "#fcd34d",
                          lineHeight: 1.6,
                          marginBottom: 12,
                        }}
                      >
                        💡 {p.note}
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "#1a2234",
                            border: "1px solid #2a3a54",
                            borderRadius: 6,
                            padding: "7px 14px",
                            color: "#818cf8",
                            fontSize: 12,
                            textDecoration: "none",
                            fontFamily: "inherit",
                          }}
                        >
                          Open on LeetCode ↗
                        </a>
                        <button
                          onClick={() => toggle(p.id)}
                          style={{
                            background: isDone
                              ? "rgba(248,113,113,0.08)"
                              : "rgba(74,222,128,0.08)",
                            border: `1px solid ${isDone ? "rgba(248,113,113,0.2)" : "rgba(74,222,128,0.2)"}`,
                            borderRadius: 6,
                            padding: "7px 14px",
                            color: isDone ? "#f87171" : "#4ade80",
                            fontSize: 12,
                            cursor: "pointer",
                            fontFamily: "inherit",
                          }}
                        >
                          {isDone ? "Mark Undone" : "Mark Done ✓"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

function StreakView({ done }) {
  const solvedDates = Object.values(done).filter(Boolean);
  const dateCounts = {};
  solvedDates.forEach((d) => {
    dateCounts[d] = (dateCounts[d] || 0) + 1;
  });

  // Build last 90 days grid
  const days = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push({ date: d, count: dateCounts[d] || 0 });
  }

  const weeks = [];
  let week = [];
  // pad start
  const firstDay = new Date(days[0].date).getDay();
  for (let i = 0; i < firstDay; i++) week.push(null);
  days.forEach((d) => {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div>
      <div style={{ fontSize: 13, color: "#4a5568", marginBottom: 20 }}>
        Last 90 days · Each cell = one calendar day · Green = problem solved
      </div>
      <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
        {dayLabels.map((l, i) => (
          <div
            key={i}
            style={{
              width: 28,
              textAlign: "center",
              fontSize: 10,
              color: "#2a3a54",
            }}
          >
            {l}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {weeks.map((week, wi) => (
          <div key={wi} style={{ display: "flex", gap: 4 }}>
            {week.map((day, di) => {
              if (!day)
                return <div key={di} style={{ width: 28, height: 28 }} />;
              const isToday =
                day.date === new Date().toISOString().slice(0, 10);
              const intensity = day.count === 0 ? 0 : day.count === 1 ? 0.5 : 1;
              return (
                <div
                  key={di}
                  title={`${day.date}: ${day.count} solved`}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 4,
                    background:
                      day.count > 0
                        ? `rgba(74,222,128,${0.2 + intensity * 0.6})`
                        : "#0c1120",
                    border: isToday ? "1px solid #4f6ef7" : "1px solid #1a2234",
                    transition: "all 0.1s",
                    cursor: "default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    color: day.count > 0 ? "#4ade80" : "transparent",
                    fontWeight: 700,
                  }}
                >
                  {day.count > 0 ? day.count : ""}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, fontSize: 12, color: "#2a3a54" }}>
        Tip: The goal isn't speed — it's showing up every single day.
      </div>
    </div>
  );
}
