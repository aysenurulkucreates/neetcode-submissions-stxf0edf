class Solution {
    levelOrder(root) {
        if(!root) return [];

        const result = [];
        const queue = [root];
        let head = 0;

        while(head < queue.length) {
            const levelSize = queue.length - head;
            const currLevel = [];

            for(let i = 0; i < levelSize; i++) {
                const currNode = queue[head++];
                currLevel.push(currNode.val);

                if(currNode.left) queue.push(currNode.left);
                if(currNode.right) queue.push(currNode.right);
            }
            result.push(currLevel);
        }
    return result;
    }
}