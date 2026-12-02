import fs from "fs/promises";
import path from "path";
import { stringify, parseDocument, Document } from "yaml";

const INPUT_DIR = "../mod";

const erroredFiles = [];

async function validate(dir) {
 try {
  const files = await fs.readdir(dir);

  if (files.length === 0) {
   console.log("No files found in the input folder.");
   return;
  }

  // 3. Process each file
  const conversionPromises = files.map(async (filename) => {
   const inputPath = path.join(dir, filename);
   const stat = await fs.stat(inputPath);
   if (!stat.isFile()) {
    validate(inputPath);
    return;
   }

   if (inputPath.indexOf("yml") < 0) {
    return;
   }

   // Read file content as string
   const rawContent = await fs.readFile(inputPath, "utf-8");

   const doc = parseDocument(rawContent);
   if (doc.errors.length > 0) {
    doc.errors.forEach((err) => console.error("Error:", err.message));
   }
   if (doc.warnings.length > 0) {
    doc.warnings.forEach((w) => console.warn("Warning:", w.message));
   }
   if (doc.errors.length || doc.warnings.length) {
    erroredFiles.push({
     file: filename,
     errors: doc.errors,
     warnings: doc.warnings,
    });
   }

   console.log(`✅ validated: ${filename}`);
  });

  // Wait for all conversions to complete simultaneously
  await Promise.all(conversionPromises);
  const errorFile = "./errors.txt";
  await fs.writeFile(errorFile, JSON.stringify(erroredFiles, null, 2), "utf-8");
 } catch (error) {
  console.error("An error occurred during processing:", error.message);
 }
}

// Execute the function
await validate(INPUT_DIR);
