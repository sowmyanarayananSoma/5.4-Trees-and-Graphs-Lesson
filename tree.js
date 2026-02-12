
import {printTree} from './tree-helper.js';

function createNode(value) {
    return {
        value: value,
        left: null,
        right: null
    };
}


const root = {
    value: 50,
    left: {
        value: 30,
        left: {
            value: 20,
            left: null,
            right: null
        },
        right: {
            value: 40,
            left: null,
            right: null
        }
    },
    right: {
        value: 80,
        left: {
            value: 70,
            left: null,
            right: null
        },
        right: {
            value: 90,
            left: null,
            right: null
        }
    }
};


printTree(root);