class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false
        }

        function sort(str){
            return str.split("").sort().join()
        }
        return sort(s) === sort(t);
    }
}
