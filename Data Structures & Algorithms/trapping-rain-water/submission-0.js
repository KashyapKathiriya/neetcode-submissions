class Solution {
    trap(height) {
        let area = 0
        let left = 0;
        let right = height.length -1
        let leftMax = 0
        let rightMax = 0

        while (left < right) {
            if (height[left] < height[right]) {
                leftMax = Math.max(leftMax, height[left])
                area += leftMax - height[left]
                left++
            } else {
                rightMax = Math.max(rightMax, height[right])
                area += rightMax - height[right]
                right--
            }
        }
        return area
    }
}