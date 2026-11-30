class Solution {
    maxSubArray(nums) {
        let currSum = nums[0];
        let bestSum = nums[0];

        for(let i = 1; i < nums.length; i++) {
            currSum = Math.max(nums[i], nums[i] + currSum);

            bestSum = Math.max(bestSum, currSum);
        }
        return bestSum;
    }
}
