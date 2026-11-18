function my_levenshtein(string1, string2) {

    let counter = 0;

    // 1. Check whether the lengths are different
    if (string1.length !== string2.length) {
        return -1;
    }

    // 2. Loop through the characters
    for (let i = 0; i < string1.length; i++) {

        // 3. Compare characters at the same position
        if (string1[i] !== string2[i]) {

            // 4. Increase the counter
            counter++;
        }
    }

    // 5. Return the total difference
    return counter;
}