class Solution {
    kClosest(points, k) {
        const maxHeap = new MaxPriorityQueue((p) => p[0] * p[0] + p[1] * p[1]);

        for(const point of points) {
            maxHeap.enqueue(point);

            if(maxHeap.size() > k) maxHeap.dequeue();
        }
        return maxHeap.toArray();
    }
}