
## 1. What happened?
A merge conflict occurred when merging feature-login into master.

## 2. Why did it happen?
Both branches independently created a file named conflict.txt,
but each branch added different content.

## 3. How was it resolved?
I opened conflict.txt, reviewed both versions, kept both lines,
removed the conflict markers, then staged and committed the resolution.
## 4. What did I learn?
Git can detect conflicting changes, but it cannot decide which
content is correct. The developer must review and resolve the conflict.
