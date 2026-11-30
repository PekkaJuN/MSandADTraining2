const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");

test('asciiart.js should output correct ASCII art for "Hello World!!"', (done) => {
  // Read the expected output from asciiartoutput.txt
  let expectedOutput = fs
    .readFileSync(path.join(__dirname, "asciiartoutput.txt"), "utf8")
    .trim();

  // Normalize line endings for the expected output
  expectedOutput = expectedOutput.replace(/\r\n/g, "\n");

  // Execute asciiart.js using execFile
  execFile(
    "node",
    [path.join(__dirname, "../asciiart.js")],
    (error, stdout, stderr) => {
      if (error) {
        done(error);
        return;
      }

      // Normalize line endings for the actual output
      let actualOutput = stdout.trim();
      actualOutput = actualOutput.replace(/\r\n/g, "\n");

      // Check if the output matches the expected output
      expect(actualOutput).toBe(expectedOutput);
      done();
    },
  );
});