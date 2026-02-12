// -------------------------------
// Pretty print BST (top-down)
// Handles multi-digit values
// -------------------------------

export function printTree(root) {
    if (root === null) {
        console.log("(empty)");
        return;
    }

    const height = getHeight(root);
    const cellWidth = getCellWidth(root); // based on widest value
    const levels = buildLevels(root, height);

    // Spaces between nodes at each level: (2^(h-level) - 1) * cellWidth
    // Spaces before first node: (2^(h-level-1) - 1) * cellWidth
    for (let level = 0; level < height; level++) {
        const floor = height - level - 1;

        const firstSpaces = (Math.pow(2, floor) - 1) * cellWidth;
        const betweenSpaces = (Math.pow(2, floor + 1) - 1) * cellWidth;

        let line = " ".repeat(firstSpaces);

        for (let i = 0; i < levels[level].length; i++) {
            const node = levels[level][i];
            const text = node ? String(node.value) : "";
            line += center(text, cellWidth);

            if (i !== levels[level].length - 1) {
                line += " ".repeat(betweenSpaces);
            }
        }

        console.log(rtrim(line));
    }
}

// ---------- helpers ----------

function getHeight(node) {
    if (node === null) return 0;
    return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function getCellWidth(node) {
    const maxDigits = getMaxDigits(node);
    // +2 gives padding so two-digit numbers don't touch
    return Math.max(3, maxDigits + 2);
}

function getMaxDigits(node) {
    if (node === null) return 0;
    const here = String(node.value).length;
    return Math.max(here, getMaxDigits(node.left), getMaxDigits(node.right));
}

function buildLevels(root, height) {
    let current = [root];
    const levels = [];

    for (let i = 0; i < height; i++) {
        levels.push(current);

        const next = [];
        for (const node of current) {
            if (node) {
                next.push(node.left);
                next.push(node.right);
            } else {
                next.push(null);
                next.push(null);
            }
        }
        current = next;
    }
    return levels;
}

function center(text, width) {
    text = String(text);
    if (text.length >= width) return text.slice(0, width);

    const left = Math.floor((width - text.length) / 2);
    const right = width - text.length - left;
    return " ".repeat(left) + text + " ".repeat(right);
}

function rtrim(s) {
    return s.replace(/\s+$/g, "");
}
