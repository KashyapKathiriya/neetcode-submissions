class Solution {
    maxArea(heights) {
        let maxarea = 0
        let left = 0;
        let right = heights.length -1

        while (left < right) {
            let width = right - left
            let height = heights[left] <= heights[right] ? heights[left] : heights[right]
            let area = width*height
            if (area>maxarea) maxarea = area
            if (heights[left] < heights[right]) {
                left++
            } else {
                right--
            }
        }
        return maxarea
    }
}