class Solution {
    maxProfit(prices) {
        let buy = 0;
        let sell = 0;
        let profit = 0;
        let maxprofit = 0
        for (let i = 0; i < prices.length; i++) {
            if (prices[i] < prices[buy]) buy = i
            if (buy < sell) {
                profit = prices[sell] - prices[buy]
            }
            maxprofit = profit > maxprofit ? profit : maxprofit
            sell++
        }
        return maxprofit
    }
}