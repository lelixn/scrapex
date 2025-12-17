import fs from "fs";
import { Parser } from "json2csv";

export function saveJSON(data, filename) {
  fs.writeFileSync(filename, JSON.stringify(data, null, 2));
}

export function saveCSV(data, filename) {
  const parser = new Parser();
  const csv = parser.parse(data);
  fs.writeFileSync(filename, csv);
}

export function saveTXT(data, filename) {
  fs.writeFileSync(filename, data);
}