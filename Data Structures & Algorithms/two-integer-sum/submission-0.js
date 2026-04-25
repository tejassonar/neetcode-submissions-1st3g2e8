class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numsMap = new Map();

        for(let i = 0; i<nums.length;i++){
            let compNum = target-nums[i]
            if(numsMap.has(compNum)){
                return [numsMap.get(compNum),i]
            }else{
                numsMap.set(nums[i], i)
            }
        }
    }
}
