/* ==========================================================================
   Topic-Wise DSA Preparation Sheet Dataset
   ========================================================================== */

export const DSA_TOPICS = [
  "All Topics",
  "Arrays",
  "Strings",
  "Linked List",
  "Stacks & Queues",
  "Trees & BST",
  "Graphs",
  "Dynamic Programming",
  "Greedy & Backtracking"
];

export const DSA_SHEET_PROBLEMS = [
  // ARRAYS
  {
    id: "dsa-1",
    title: "Two Sum",
    topic: "Arrays",
    difficulty: "Easy",
    companyTags: ["Google", "Amazon", "Meta", "Microsoft"],
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    problemStatement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    constraints: "2 <= nums.length <= 10^4, -10^9 <= nums[i] <= 10^9",
    example: "Input: nums = [2,7,11,15], target = 9 | Output: [0,1]",
    optimalApproach: "Use a Hash Map to store numbers and their indices as we iterate. For each element x, check if (target - x) exists in the map.",
    solutions: {
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    for (int i = 0; i < nums.size(); i++) {
        int diff = target - nums[i];
        if (mp.find(diff) != mp.end()) return {mp[diff], i};
        mp[nums[i]] = i;
    }
    return {};
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (map.containsKey(diff)) return new int[] { map.get(diff), i };
        map.put(nums[i], i);
    }
    return new int[]{};
}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      javascript: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) return [map.get(diff), i];
        map.set(nums[i], i);
    }
    return [];
}`
    }
  },
  {
    id: "dsa-2",
    title: "Kadane's Algorithm - Maximum Subarray",
    topic: "Arrays",
    difficulty: "Medium",
    companyTags: ["Amazon", "TCS", "Infosys", "Microsoft"],
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    problemStatement: "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    constraints: "1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4",
    example: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4] | Output: 6 (Subarray: [4,-1,2,1])",
    optimalApproach: "Maintain `current_sum` and `max_sum`. Iterate through the array. Add the current element to `current_sum`. If `current_sum` becomes negative, reset it to 0. Update `max_sum` at each step.",
    solutions: {
      cpp: `int maxSubArray(vector<int>& nums) {
    int maxSum = nums[0], currSum = 0;
    for (int num : nums) {
        currSum += num;
        maxSum = max(maxSum, currSum);
        if (currSum < 0) currSum = 0;
    }
    return maxSum;
}`,
      java: `public int maxSubArray(int[] nums) {
    int maxSum = nums[0], currSum = 0;
    for (int num : nums) {
        currSum += num;
        maxSum = Math.max(maxSum, currSum);
        if (currSum < 0) currSum = 0;
    }
    return maxSum;
}`,
      python: `def maxSubArray(nums: list[int]) -> int:
    max_sum, curr_sum = nums[0], 0
    for num in nums:
        curr_sum += num
        max_sum = max(max_sum, curr_sum)
        if curr_sum < 0:
            curr_sum = 0
    return max_sum`,
      javascript: `function maxSubArray(nums) {
    let maxSum = nums[0], currSum = 0;
    for (let num of nums) {
        currSum += num;
        maxSum = Math.max(maxSum, currSum);
        if (currSum < 0) currSum = 0;
    }
    return maxSum;
}`
    }
  },

  // STRINGS
  {
    id: "dsa-3",
    title: "Valid Anagram",
    topic: "Strings",
    difficulty: "Easy",
    companyTags: ["Google", "Zoho", "Accenture"],
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    problemStatement: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
    constraints: "1 <= s.length, t.length <= 5 * 10^4",
    example: "Input: s = 'anagram', t = 'nagaram' | Output: true",
    optimalApproach: "Use a frequency array of size 26 for lowercase English letters. Increment frequencies for `s` and decrement for `t`. If all frequencies are zero, they are anagrams.",
    solutions: {
      cpp: `bool isAnagram(string s, string t) {
    if (s.length() != t.length()) return false;
    int count[26] = {0};
    for (int i = 0; i < s.length(); i++) {
        count[s[i] - 'a']++;
        count[t[i] - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
      java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
      python: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t): return False
    count = {}
    for char in s:
        count[char] = count.get(char, 0) + 1
    for char in t:
        if char not in count or count[char] == 0:
            return False
        count[char] -= 1
    return True`,
      javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        count[s.charCodeAt(i) - 97]++;
        count[t.charCodeAt(i) - 97]--;
    }
    return count.every(c => c === 0);
}`
    }
  },

  // LINKED LIST
  {
    id: "dsa-4",
    title: "Reverse a Linked List",
    topic: "Linked List",
    difficulty: "Easy",
    companyTags: ["Amazon", "Microsoft", "TCS"],
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    problemStatement: "Given the `head` of a singly linked list, reverse the list, and return the reversed list's head.",
    constraints: "Number of nodes is in range [0, 5000].",
    example: "Input: head = [1,2,3,4,5] | Output: [5,4,3,2,1]",
    optimalApproach: "Use three pointers: `prev = null`, `curr = head`, and `next = null`. Iterate through the list, re-pointing `curr.next` to `prev` and moving forward.",
    solutions: {
      cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode *nextTemp = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`,
      java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`,
      python: `def reverseList(head: Optional[ListNode]) -> Optional[ListNode]:
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      javascript: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr !== null) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`
    }
  },

  // DYNAMIC PROGRAMMING
  {
    id: "dsa-5",
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    difficulty: "Easy",
    companyTags: ["Amazon", "Google", "Flipkart"],
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    problemStatement: "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    constraints: "1 <= n <= 45",
    example: "Input: n = 3 | Output: 3 (Ways: 1+1+1, 1+2, 2+1)",
    optimalApproach: "Notice that ways(n) = ways(n-1) + ways(n-2), which is the Fibonacci sequence. Use two variables to store previous step counts with O(1) space.",
    solutions: {
      cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
      java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
      python: `def climbStairs(n: int) -> int:
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
      javascript: `function climbStairs(n) {
    if (n <= 2) return n;
    let a = 1, b = 2;
    for (let i = 3; i <= n; i++) {
        let c = a + b;
        a = b;
        b = c;
    }
    return b;
}`
    }
  }
];
