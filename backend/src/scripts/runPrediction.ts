import { exec } from "child_process";
import path from "path";

export function runPrediction() {

  const projectRoot = path.resolve(
    process.cwd(),
    ".."
  );

  const scriptDir = path.join(
    projectRoot,
    "ml"
  );

  const pythonPath = path.join(
    scriptDir,
    "venv",
    "bin",
    "python3"
  );

  const scriptPath = path.join(
    scriptDir,
    "predict_latest.py"
  );

  exec(
    `"${pythonPath}" "${scriptPath}"`,
    {
      cwd: scriptDir
    },
    (error, stdout, stderr) => {

      if (error) {

        console.error(
          "[ML] Prediction Error:",
          error
        );

        return;
      }

      if (stderr) {

        console.error(
          "[ML] STDERR:",
          stderr
        );

      }

      console.log(
        "[ML] Prediction completed"
      );

      console.log(stdout);

    }
  );

}